import json
import frappe
from frappe import _

@frappe.whitelist()
def sync_nextjs_invoice(payload=None):
    """
    Whitelisted Frappe API Bridge Method:
    Receives JSON payload from Next.js BFF and creates an official ERPNext Sales Invoice document.
    Automatically triggers General Ledger (GL) postings and Oman VAT (5%) tax entries.
    """
    try:
        if isinstance(payload, str):
            payload = json.loads(payload)
        elif not payload and frappe.request:
            payload = json.loads(frappe.request.data)

        if not payload:
            frappe.throw(_("Missing invoice payload from Next.js BFF"))

        client_name = payload.get("client_name")
        items_data = payload.get("items", [])
        payment_method = payload.get("payment_method", "bank")
        posting_date = payload.get("invoice_date", frappe.utils.today())

        if not client_name or not items_data:
            return {
                "status": "error",
                "message": "اسم العميل وبنود الفاتورة مطلوبة لترحيل القيد المحاسبي"
            }

        # 1. Ensure Customer exists in ERPNext
        if not frappe.db.exists("Customer", client_name):
            customer_doc = frappe.get_doc({
                "doctype": "Customer",
                "customer_name": client_name,
                "customer_group": "All Customer Groups",
                "territory": "Oman"
            })
            customer_doc.insert(ignore_permissions=True)

        # 2. Build Sales Invoice Item List
        invoice_items = []
        for item in items_data:
            item_code = item.get("description", "خدمات عامة")
            qty = float(item.get("quantity", 1))
            rate = float(item.get("unitPrice", 0))

            # Ensure dummy service Item exists
            if not frappe.db.exists("Item", item_code):
                item_doc = frappe.get_doc({
                    "doctype": "Item",
                    "item_code": item_code,
                    "item_name": item_code,
                    "item_group": "Services",
                    "is_sales_item": 1
                })
                item_doc.insert(ignore_permissions=True)

            invoice_items.append({
                "item_code": item_code,
                "qty": qty,
                "rate": rate
            })

        # 3. Create ERPNext Sales Invoice Document with Oman VAT 5%
        sales_invoice = frappe.get_doc({
            "doctype": "Sales Invoice",
            "customer": client_name,
            "posting_date": posting_date,
            "due_date": payload.get("due_date") or posting_date,
            "items": invoice_items,
            "is_pos": 1 if payment_method == "cash" else 0,
            "taxes": [
                {
                    "charge_type": "On Net Total",
                    "account_head": "VAT 5% - Deshal",
                    "description": "ضريبة القيمة المضافة العمانية 5%",
                    "rate": 5.0
                }
            ] if payload.get("vat_amount", 0) > 0 else []
        })

        # 4. Save and Submit to post General Ledger (GL) entries
        sales_invoice.insert(ignore_permissions=True)
        sales_invoice.submit()

        frappe.db.commit()

        return {
            "status": "success",
            "invoice_name": sales_invoice.name,
            "grand_total": sales_invoice.grand_total,
            "message": f"تم إنشاء الفاتورة {sales_invoice.name} وترحيل القيود بنجاح إلى ERPNext"
        }

    except Exception as e:
        frappe.log_error(title="NextJS Invoice Sync Error", message=frappe.get_traceback())
        return {
            "status": "error",
            "message": str(e)
        }
