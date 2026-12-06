// Copyright (c) 2020, Frappe Technologies Pvt. Ltd. and Contributors
// MIT License. See license.txt

frappe.listview_settings["Job Offer"] = {
	add_fields: ["company", "designation", "job_applicant", "status"],
	get_indicator: function (doc) {
		if (doc.status == "Draft") {
			return [__(doc.status, null, "Job Offer"), "red", "status,=," + doc.status];
		} else if (doc.status == "Ready to Send") {
			return [__(doc.status, null, "Job Offer"), "blue", "status,=," + doc.status];
		} else if (doc.status == "Accepted") {
			return [__(doc.status, null, "Job Offer"), "green", "status,=," + doc.status];
		} else if (doc.status == "Awaiting Response") {
			return [__(doc.status, null, "Job Offer"), "orange", "status,=," + doc.status];
		} else if (doc.status == "Rejected") {
			return [__(doc.status, null, "Job Offer"), "red", "status,=," + doc.status];
		}
	},
};
