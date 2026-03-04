const fs = require("fs");

// Get transcript file path from command argument
const transcriptPath = process.argv[2];

// Read transcript
const transcript = fs.readFileSync(transcriptPath, "utf8");

// Helper function
function contains(text) {
  return transcript.toLowerCase().includes(text);
}

// Build Account Memo
const memo = {
  account_id: "acc_" + Date.now(),
  company_name: "",
  business_hours: null,
  office_address: "",
  services_supported: [],
  emergency_definition: [],
  emergency_routing_rules: {},
  non_emergency_routing_rules: {},
  call_transfer_rules: {},
  integration_constraints: [],
  after_hours_flow_summary: "",
  office_hours_flow_summary: "",
  questions_or_unknowns: [],
  notes: ""
};

// Extract company name
const companyMatch = transcript.match(/Company:\s*(.*)/i);
if (companyMatch) {
  memo.company_name = companyMatch[1].trim();
} else {
  memo.questions_or_unknowns.push("Company name not mentioned");
}

// Detect services
if (contains("sprinkler")) memo.services_supported.push("sprinkler");
if (contains("fire alarm")) memo.services_supported.push("fire_alarm");
if (contains("inspection")) memo.services_supported.push("inspection");

// Business hours
if (contains("8am to 5pm")) {
  memo.business_hours = {
    days: "Mon-Fri",
    start: "08:00",
    end: "17:00",
    timezone: ""
  };
} else {
  memo.questions_or_unknowns.push("Business hours not clearly specified");
}

// Emergency detection
if (contains("emergency") || contains("leak")) {
  memo.emergency_definition.push("sprinkler leak or fire alarm trigger");
}

// Integration
if (contains("servicetrade")) {
  memo.integration_constraints.push("Uses ServiceTrade");
}

// Notes
memo.notes = "Extracted automatically from demo transcript";

// Print JSON
console.log(JSON.stringify(memo, null, 2));