const equipmentLedger = {
  "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
  "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
  "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
  "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
};

function serializeLedger(ledger) {
  return JSON.stringify(ledger);
}

function loadLedger(json) {
  return JSON.parse(json);
}

function checkoutDevice(ledger, assetTag, borrower) {
  const updatedLedger = loadLedger(serializeLedger(ledger));
  if (!Object.hasOwn(updatedLedger, assetTag)) {
    return {
      ledger: updatedLedger,
      message: `Device ${assetTag} was not found.`
    };
  }
  if (updatedLedger[assetTag].status === "CheckedOut") {
    return {
      ledger: updatedLedger,
      message: `Device ${assetTag} is already checked out.`
    };
  }
  updatedLedger[assetTag].borrower = {
    name: borrower.name,
    email: borrower.email
  };
  updatedLedger[assetTag].status = "CheckedOut";
  return {
    ledger: updatedLedger,
    message: `Device ${assetTag} checked out to ${borrower.name}`
  };
}

function checkinDevice(ledger, assetTag) {
  const updatedLedger = loadLedger(serializeLedger(ledger));
  if (!Object.hasOwn(updatedLedger, assetTag)) {
    return {
      ledger: updatedLedger,
      message: `Device ${assetTag} was not found.`
    };
  }
  updatedLedger[assetTag].borrower = {name: "", email: ""};
  updatedLedger[assetTag].dueDate = "";
  updatedLedger[assetTag].status = "CheckedIn";
  return {
    ledger: updatedLedger,
    message: `Device ${assetTag} has been checked in.`
  };
}

function listOverdueDevices(ledger, today) {
  function parseDate(dateStr) {
    if (!dateStr) {
      return null;
    }
    const parts = dateStr.split("/");
    const month = Number(parts[0]);
    const day = Number(parts[1]);
    const year = Number(parts[2]);
    return year * 10000 + month * 100 + day;
  }
  const todayNum = parseDate(today);
  const devices = Object.values(ledger);
  const overdueDevices = [];
  for (let i = 0; i < devices.length; i++) {
    const device = devices[i];
    if (device.status === "CheckedOut" && device.dueDate) {
      if (parseDate(device.dueDate) < todayNum) {
        overdueDevices.push(device);
      }
    }
  }
  overdueDevices.sort(function (a, b) {
    return parseDate(a.dueDate) - parseDate(b.dueDate);
  });
  return overdueDevices;
}