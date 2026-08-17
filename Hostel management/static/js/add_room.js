/*
    Add Room JS - Version 2.1
    Smart Hostel Management System

    What this file handles:
    - Hostel Type -> dynamic hostel loading from /get_hostels/<hostel_type>
    - Hostel Name -> dynamic floor generation
    - Capacity -> occupied/available calculation
    - Cleaner client-side validation
    - No hardcoded hostel arrays
    - No legacy "Need New Hostel" logic
*/

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const selectors = {
        form: "form",
        roomNo: "#roomNo, #room_no, [name='room_no']",
        hostelType: "#hostelType, #hostel_type, [name='hostel_type']",
        hostelName: "#hostelName, #hostel_name, [name='hostel_name']",
        floor: "#floor, #roomFloor, [name='floor']",
        capacity: "#capacity, #roomCapacity, [name='capacity']",
        occupied: "#occupiedStudents, #occupied, [name='occupied']",
        available: "#availableBeds, #available, [name='available']",
        status: "#status, #roomStatus, [name='status']"
    };

    const form = document.querySelector(selectors.form);
    const roomNoInput = document.querySelector(selectors.roomNo);
    const hostelTypeSelect = document.querySelector(selectors.hostelType);
    const hostelNameSelect = document.querySelector(selectors.hostelName);
    const floorSelect = document.querySelector(selectors.floor);
    const capacityInput = document.querySelector(selectors.capacity);
    const occupiedInput = document.querySelector(selectors.occupied);
    const availableInput = document.querySelector(selectors.available);
    const statusSelect = document.querySelector(selectors.status);

    let currentHostels = [];

    if (!form) {
        return;
    }

    initializeAddRoomForm();

    function initializeAddRoomForm() {
        removeLegacyNewHostelFields();
        setInitialReadonlyValues();
        resetHostelDropdown();
        resetFloorDropdown();

        hostelTypeSelect?.addEventListener("change", handleHostelTypeChange);
        hostelNameSelect?.addEventListener("change", handleHostelNameChange);
        capacityInput?.addEventListener("input", updateBedCounts);
        occupiedInput?.addEventListener("input", updateBedCounts);
        form.addEventListener("submit", handleFormSubmit);

        if (hostelTypeSelect?.value) {
            handleHostelTypeChange();
        }

        updateBedCounts();
    }

    function removeLegacyNewHostelFields() {
        const legacyIds = [
            "needNewHostel",
            "newHostelBox",
            "newHostelName"
        ];

        legacyIds.forEach(function (id) {
            const element = document.getElementById(id);

            if (element) {
                const wrapper = element.closest(".input-box") || element;
                wrapper.remove();
            }
        });
    }

    function setInitialReadonlyValues() {
        if (occupiedInput && !occupiedInput.value) {
            occupiedInput.value = "0";
        }

        if (occupiedInput) {
            occupiedInput.readOnly = true;
        }

        if (availableInput) {
            availableInput.readOnly = true;
        }
    }

    async function handleHostelTypeChange() {
        const hostelType = normalizeValue(hostelTypeSelect?.value);

        clearMessage();
        currentHostels = [];
        resetHostelDropdown();
        resetFloorDropdown();

        if (!hostelType) {
            updateBedCounts();
            return;
        }

        setSelectLoading(hostelNameSelect, "Loading hostels...");

        try {
            const response = await fetch(`/get_hostels/${encodeURIComponent(hostelType)}`, {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Hostel list request failed.");
            }

            const data = await response.json();
            currentHostels = Array.isArray(data) ? data : [];

            populateHostelDropdown(currentHostels);
        } catch (error) {
            currentHostels = [];
            resetHostelDropdown("Hostel list load nahi ho paayi");
            showMessage(
                "Hostel list load nahi ho paayi. Please page refresh karke dobara try karo.",
                "danger"
            );
        }
    }

    function populateHostelDropdown(hostels) {
        resetHostelDropdown();

        if (!hostelNameSelect) {
            return;
        }

        if (!hostels.length) {
            hostelNameSelect.innerHTML = "";
            hostelNameSelect.appendChild(createOption("", "No active hostel found"));
            hostelNameSelect.disabled = true;
            showMessage("Selected hostel type ke liye koi active hostel nahi mila.", "warning");
            return;
        }

        hostelNameSelect.disabled = false;

        hostels.forEach(function (hostel) {
            const hostelName = hostel.hostel_name || hostel.name || "";
            const totalFloors = Number(hostel.total_floors || hostel.floors || 0);

            if (!hostelName) {
                return;
            }

            const option = createOption(hostelName, hostelName);
            option.dataset.hostelId = hostel.id || "";
            option.dataset.hostelType = hostel.hostel_type || hostelTypeSelect?.value || "";
            option.dataset.totalFloors = String(totalFloors);

            hostelNameSelect.appendChild(option);
        });
    }

    function handleHostelNameChange() {
        clearMessage();
        resetFloorDropdown();

        const selectedHostel = getSelectedHostel();

        if (!selectedHostel) {
            return;
        }

        const totalFloors = Number(selectedHostel.total_floors || selectedHostel.floors || 0);

        if (!Number.isInteger(totalFloors) || totalFloors < 0) {
            showMessage("Selected hostel ke floor data me problem hai.", "danger");
            return;
        }

        generateFloorOptions(totalFloors);
    }

    function getSelectedHostel() {
        const selectedName = normalizeValue(hostelNameSelect?.value);

        if (!selectedName) {
            return null;
        }

        return currentHostels.find(function (hostel) {
            const hostelName = hostel.hostel_name || hostel.name || "";
            return hostelName === selectedName;
        }) || null;
    }

    function generateFloorOptions(totalFloors) {
        if (!floorSelect) {
            return;
        }

        floorSelect.disabled = false;
        floorSelect.innerHTML = "";
        floorSelect.appendChild(createOption("", "Select Floor"));
        floorSelect.appendChild(createOption("Ground Floor", "Ground Floor"));

        for (let floorNumber = 1; floorNumber <= totalFloors; floorNumber += 1) {
            const label = `${getOrdinal(floorNumber)} Floor`;
            floorSelect.appendChild(createOption(label, label));
        }
    }

    function updateBedCounts() {
        const capacity = toPositiveNumber(capacityInput?.value);
        const occupied = toPositiveNumber(occupiedInput?.value);
        const available = Math.max(capacity - occupied, 0);

        if (occupiedInput && !occupiedInput.value) {
            occupiedInput.value = "0";
        }

        if (availableInput) {
            availableInput.value = capacity > 0 ? String(available) : "";
        }

        updateStatus(available, capacity);
    }

    function updateStatus(available, capacity) {
        if (!statusSelect) {
            return;
        }

        const availableOption = findOptionByValueOrText(statusSelect, "Available");
        const fullOption = findOptionByValueOrText(statusSelect, "Full");

        if (capacity <= 0) {
            statusSelect.value = "";
            return;
        }

        if (available > 0 && availableOption) {
            statusSelect.value = availableOption.value;
            return;
        }

        if (available <= 0 && fullOption) {
            statusSelect.value = fullOption.value;
        }
    }

    function handleFormSubmit(event) {
        clearMessage();
        updateBedCounts();

        const validation = validateForm();

        if (!validation.isValid) {
            event.preventDefault();
            showMessage(validation.message, "danger");

            if (validation.field) {
                validation.field.focus();
            }
        }
    }

    function validateForm() {
        const roomNo = normalizeValue(roomNoInput?.value);
        const hostelType = normalizeValue(hostelTypeSelect?.value);
        const hostelName = normalizeValue(hostelNameSelect?.value);
        const floor = normalizeValue(floorSelect?.value);
        const capacity = toPositiveNumber(capacityInput?.value);
        const occupied = toPositiveNumber(occupiedInput?.value);
        const available = toPositiveNumber(availableInput?.value);
        const status = normalizeValue(statusSelect?.value);

        if (!roomNo) {
            return invalid("Please room number enter karo.", roomNoInput);
        }

        if (roomNo.length > 20) {
            return invalid("Room number 20 characters se zyada nahi hona chahiye.", roomNoInput);
        }

        if (!hostelType) {
            return invalid("Please hostel type select karo.", hostelTypeSelect);
        }

        if (!hostelName) {
            return invalid("Please hostel name select karo.", hostelNameSelect);
        }

        if (!floor) {
            return invalid("Please floor select karo.", floorSelect);
        }

        if (!Number.isInteger(capacity) || capacity < 1) {
            return invalid("Room capacity minimum 1 honi chahiye.", capacityInput);
        }

        if (capacity > 10) {
            return invalid("Room capacity 10 se zyada nahi honi chahiye.", capacityInput);
        }

        if (occupied < 0) {
            return invalid("Occupied students negative nahi ho sakte.", occupiedInput);
        }

        if (occupied > capacity) {
            return invalid("Occupied students capacity se zyada nahi ho sakte.", occupiedInput);
        }

        if (available !== capacity - occupied) {
            return invalid("Available beds calculation incorrect hai. Please capacity dobara check karo.", capacityInput);
        }

        if (!status) {
            return invalid("Please room status select karo.", statusSelect);
        }

        return {
            isValid: true,
            message: "",
            field: null
        };
    }

    function invalid(message, field) {
        return {
            isValid: false,
            message: message,
            field: field || null
        };
    }

    function resetHostelDropdown(message) {
        if (!hostelNameSelect) {
            return;
        }

        hostelNameSelect.innerHTML = "";
        hostelNameSelect.appendChild(createOption("", message || "Select Hostel Name"));
        hostelNameSelect.disabled = !hostelTypeSelect?.value;
    }

    function resetFloorDropdown() {
        if (!floorSelect) {
            return;
        }

        floorSelect.innerHTML = "";
        floorSelect.appendChild(createOption("", "Select Floor"));
        floorSelect.disabled = !hostelNameSelect?.value;
    }

    function setSelectLoading(selectElement, message) {
        if (!selectElement) {
            return;
        }

        selectElement.innerHTML = "";
        selectElement.appendChild(createOption("", message));
        selectElement.disabled = true;
    }

    function createOption(value, text) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = text;
        return option;
    }

    function normalizeValue(value) {
        return String(value || "").trim();
    }

    function toPositiveNumber(value) {
        const number = Number(value);

        if (!Number.isFinite(number) || number < 0) {
            return 0;
        }

        return Math.floor(number);
    }

    function getOrdinal(number) {
        const lastTwoDigits = number % 100;

        if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
            return `${number}th`;
        }

        switch (number % 10) {
            case 1:
                return `${number}st`;
            case 2:
                return `${number}nd`;
            case 3:
                return `${number}rd`;
            default:
                return `${number}th`;
        }
    }

    function findOptionByValueOrText(selectElement, expectedValue) {
        const normalizedExpected = expectedValue.toLowerCase();

        return Array.from(selectElement.options).find(function (option) {
            return option.value.toLowerCase() === normalizedExpected ||
                option.textContent.trim().toLowerCase() === normalizedExpected;
        });
    }

    function showMessage(message, type) {
        const messageBox = getOrCreateMessageBox();
        const className = getMessageClass(type);

        messageBox.className = className;
        messageBox.textContent = message;
        messageBox.style.display = "block";
    }

    function clearMessage() {
        const messageBox = document.getElementById("addRoomJsMessage");

        if (!messageBox) {
            return;
        }

        messageBox.textContent = "";
        messageBox.style.display = "none";
    }

    function getOrCreateMessageBox() {
        let messageBox = document.getElementById("addRoomJsMessage");

        if (messageBox) {
            return messageBox;
        }

        messageBox = document.createElement("div");
        messageBox.id = "addRoomJsMessage";
        messageBox.setAttribute("role", "alert");
        messageBox.style.marginBottom = "15px";

        form.parentNode.insertBefore(messageBox, form);

        return messageBox;
    }

    function getMessageClass(type) {
        const normalizedType = type || "danger";

        return [
            "alert",
            `alert-${normalizedType}`
        ].join(" ");
    }
});