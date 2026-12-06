frappe.listview_settings["Employee Referral"] = {
	add_fields: ["status"],
	get_indicator: function (doc) {
		if (doc.status == "Pending") {
			return [__(doc.status, null, "Employee Referral"), "grey", "status,=," + doc.status];
		} else if (doc.status == "In Process") {
			return [__(doc.status, null, "Employee Referral"), "orange", "status,=," + doc.status];
		} else if (doc.status == "Accepted") {
			return [__(doc.status, null, "Employee Referral"), "green", "status,=," + doc.status];
		} else if (doc.status == "Rejected") {
			return [__(doc.status, null, "Employee Referral"), "red", "status,=," + doc.status];
		}
	},
};
