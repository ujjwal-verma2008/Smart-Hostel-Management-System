document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    const moveRadio = document.querySelector(
        'input[name="request_type"][value="move"]'
    );
    const exchangeRadio = document.querySelector(
        'input[name="request_type"][value="exchange"]'
    );

    const moveSection = document.getElementById("move-section");
    const exchangeSection = document.getElementById("exchange-section");

    const requestedHostel = document.getElementById("requested_hostel");
    const requestedFloor = document.getElementById("requested_floor");
    const requestedRoom = document.getElementById("requested_room");

    const exchangeHostel = document.getElementById("exchange_hostel");
    const exchangeFloor = document.getElementById("exchange_floor");
    const exchangeRoom = document.getElementById("exchange_room");
    const exchangeStudent = document.getElementById("exchange_student");

    const preview = document.getElementById("student-preview-content");
    const reason = document.querySelector('textarea[name="reason"]');

    if (hasElement(reason)) {

        const counter = document.createElement("small");

        counter.className = "char-counter";

        reason.parentNode.appendChild(counter);

        function updateCounter() {

            counter.textContent =
                `${reason.value.length} / 500 Characters`;

        }

        updateCounter();

        reason.addEventListener(
            "input",
            updateCounter
        );

    }

    const studentsById = new Map();

    function hasElement(element) {
        return element !== null && element !== undefined;
    }

    function isExchangeMode() {
        return hasElement(exchangeRadio) && exchangeRadio.checked;
    }

    function setSelectOptions(select, options, placeholder, valueKey, labelKey) {
        if (!hasElement(select)) {
            return;
        }

        select.innerHTML = "";

        const placeholderOption = document.createElement("option");
        placeholderOption.value = "";
        placeholderOption.textContent = placeholder;
        select.appendChild(placeholderOption);

        options.forEach((item) => {
            const option = document.createElement("option");

            if (typeof item === "string" || typeof item === "number") {
                option.value = item;
                option.textContent = item;
            } else {
                option.value = item[valueKey];
                option.textContent = item[labelKey] || item[valueKey];
            }

            select.appendChild(option);
        });
    }

    function setLoading(select, message) {
        setSelectOptions(select, [], message, "value", "label");
    }

    function setError(select, message) {
        setSelectOptions(select, [], message, "value", "label");
    }

    function resetMoveRooms() {
        setSelectOptions(requestedRoom, [], "Select Room", "room_no", "room_no");
    }

    function resetExchangeRooms() {
        setSelectOptions(exchangeRoom, [], "Select Room", "room_no", "room_no");
        resetExchangeStudents();
    }

    function resetExchangeStudents() {
        studentsById.clear();
        setSelectOptions(exchangeStudent, [], "Select Student", "id", "name");
        showEmptyPreview();
    }

    function showEmptyPreview() {
        if (hasElement(preview)) {
            preview.textContent = "Select a student to view details.";
        }
    }

    function showMessage(message) {

        const oldMessage = document.querySelector(".js-error-message");

        if (oldMessage) {
            oldMessage.remove();
        }

        const error = document.createElement("div");

        error.className = "flash danger js-error-message";

        error.innerHTML = `
            <i class="fa-solid fa-circle-exclamation"></i>
            ${message}
        `;

        const card = document.querySelector(".card");

        if (card) {

            card.insertBefore(error, card.firstChild);

            error.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            setTimeout(() => {

                error.style.opacity = "0";

                error.style.transform = "translateY(-10px)";

                setTimeout(() => error.remove(), 400);

            }, 3500);

        }

    }

    async function fetchJson(url) {
        const response = await fetch(url, {
            headers: {
                Accept: "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        return response.json();
    }

    async function loadFloors(hostelSelect, floorSelect, roomResetCallback) {
        if (!hasElement(hostelSelect) || !hasElement(floorSelect)) {
            return;
        }

        const hostel = hostelSelect.value.trim();

        setSelectOptions(floorSelect, [], "Select Floor", "value", "label");
        roomResetCallback();

        if (hostel === "") {
            return;
        }

        setLoading(floorSelect, "Loading...");

        try {
            const floors = await fetchJson(
                `/get_floors/${encodeURIComponent(hostel)}`
            );

            setSelectOptions(floorSelect, floors, "Select Floor", "value", "label");
        } catch (error) {
            console.error(error);
            setError(floorSelect, "Unable to Load");
        }
    }

    async function loadMoveRooms() {
        if (!hasElement(requestedHostel) || !hasElement(requestedRoom)) {
            return;
        }

        const hostel = requestedHostel.value.trim();
        const floor = hasElement(requestedFloor) ? requestedFloor.value.trim() : "";

        resetMoveRooms();

        if (hostel === "") {
            return;
        }

        if (hasElement(requestedFloor) && floor === "") {
            return;
        }

        setLoading(requestedRoom, "Loading...");

        const newRoute = `/get_available_rooms/${encodeURIComponent(hostel)}/${encodeURIComponent(floor)}`;
        const oldRoute = `/get_rooms/${encodeURIComponent(hostel)}`;

        try {
            const rooms = await fetchJson(hasElement(requestedFloor) ? newRoute : oldRoute);
            setSelectOptions(requestedRoom, rooms, "Select Room", "room_no", "room_no");
        } catch (error) {
            if (hasElement(requestedFloor)) {
                try {
                    const rooms = await fetchJson(oldRoute);
                    setSelectOptions(requestedRoom, rooms, "Select Room", "room_no", "room_no");
                    return;
                } catch (fallbackError) {
                    console.error(fallbackError);
                }
            } else {
                console.error(error);
            }

            setError(requestedRoom, "Unable to Load");
        }
    }

    async function loadExchangeRooms() {
        if (
            !hasElement(exchangeHostel) ||
            !hasElement(exchangeFloor) ||
            !hasElement(exchangeRoom)
        ) {
            return;
        }

        const hostel = exchangeHostel.value.trim();
        const floor = exchangeFloor.value.trim();

        resetExchangeRooms();

        if (hostel === "" || floor === "") {
            return;
        }

        setLoading(exchangeRoom, "Loading...");

        try {
            const rooms = await fetchJson(
                `/get_exchange_rooms/${encodeURIComponent(hostel)}/${encodeURIComponent(floor)}`
            );

            setSelectOptions(exchangeRoom, rooms, "Select Room", "room_no", "room_no");
        } catch (error) {
            console.error(error);
            setError(exchangeRoom, "Unable to Load");
        }
    }

    async function loadExchangeStudents() {
        if (
            !hasElement(exchangeHostel) ||
            !hasElement(exchangeRoom) ||
            !hasElement(exchangeStudent)
        ) {
            return;
        }

        const hostel = exchangeHostel.value.trim();
        const room = exchangeRoom.value.trim();

        resetExchangeStudents();

        if (hostel === "" || room === "") {
            return;
        }

        setLoading(exchangeStudent, "Loading...");

        try {
            const students = await fetchJson(
                `/get_students/${encodeURIComponent(hostel)}/${encodeURIComponent(room)}`
            );

            studentsById.clear();

            students.forEach((student) => {
                studentsById.set(String(student.id), student);
            });

            setSelectOptions(exchangeStudent, students, "Select Student", "id", "name");
        } catch (error) {
            console.error(error);
            setError(exchangeStudent, "Unable to Load");
        }
    }

    function showStudentPreview() {
        if (!hasElement(preview) || !hasElement(exchangeStudent)) {
            return;
        }

        const selectedId = exchangeStudent.value;
        const student = studentsById.get(String(selectedId));

        if (!student) {
            showEmptyPreview();
            return;
        }

        preview.innerHTML = `
            <div class="preview-row">
                <strong>Name:</strong>
                <span>${escapeHtml(student.name || "-")}</span>
            </div>
            <div class="preview-row">
                <strong>Student ID:</strong>
                <span>${escapeHtml(student.student_id || "-")}</span>
            </div>
            <div class="preview-row">
                <strong>Course:</strong>
                <span>${escapeHtml(student.course || "-")}</span>
            </div>
            <div class="preview-row">
                <strong>Branch:</strong>
                <span>${escapeHtml(student.branch || "-")}</span>
            </div>
            <div class="preview-row">
                <strong>Year:</strong>
                <span>${escapeHtml(student.year || "-")}</span>
            </div>
            <div class="preview-row">
                <strong>Room:</strong>
                <span>${escapeHtml(student.room_no || exchangeRoom.value || "-")}</span>
            </div>
        `;
    }

    function escapeHtml(value) {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    function setSectionFields(section, enabled) {
        if (!hasElement(section)) {
            return;
        }

        section
            .querySelectorAll("input, select, textarea")
            .forEach((field) => {
                field.disabled = !enabled;
            });
    }

    function setRequired(field, required) {
        if (hasElement(field)) {
            field.required = required;
        }
    }

    function ensureHiddenField(name) {
        let field = form.querySelector(`input[type="hidden"][name="${name}"]`);

        if (!field) {
            field = document.createElement("input");
            field.type = "hidden";
            field.name = name;
            form.appendChild(field);
        }

        return field;
    }

    function removeHiddenField(name) {
        const field = form.querySelector(`input[type="hidden"][name="${name}"]`);

        if (field) {
            field.remove();
        }
    }

    function syncExchangeAliases() {
        if (!hasElement(form)) {
            return;
        }

        if (!isExchangeMode()) {
            removeHiddenField("requested_hostel");
            removeHiddenField("requested_room");
            removeHiddenField("requested_floor");
            removeHiddenField("exchange_student_name");
            removeHiddenField("exchange_student_id");
            return;
        }

        ensureHiddenField("requested_hostel").value = exchangeHostel.value;
        ensureHiddenField("requested_room").value = exchangeRoom.value;
        ensureHiddenField("requested_floor").value = exchangeFloor.value;

        const selectedStudent = studentsById.get(String(exchangeStudent.value));
        ensureHiddenField("exchange_student_name").value = selectedStudent
            ? selectedStudent.name
            : "";

        ensureHiddenField("exchange_student_id").value =
            selectedStudent 
            ? selectedStudent.id 
            : "";
    }

    function toggleRequestType() {
        const exchange = isExchangeMode();

        if (hasElement(moveSection)) {
            moveSection.style.display = exchange ? "none" : "block";
        }

        if (hasElement(exchangeSection)) {
            exchangeSection.style.display = exchange ? "block" : "none";
        }

        setSectionFields(moveSection, !exchange);
        setSectionFields(exchangeSection, exchange);

        setRequired(requestedHostel, !exchange);
        setRequired(requestedFloor, !exchange && hasElement(requestedFloor));
        setRequired(requestedRoom, !exchange);

        setRequired(exchangeHostel, exchange);
        setRequired(exchangeFloor, exchange);
        setRequired(exchangeRoom, exchange);
        setRequired(exchangeStudent, exchange);

        syncExchangeAliases();
    }

    function validateForm(event) {
        if (!hasElement(form)) {
            return;
        }

        syncExchangeAliases();

        if (isExchangeMode()) {
            if (!exchangeHostel.value) {
                event.preventDefault();
                showMessage("Please select exchange hostel.");
                exchangeHostel.focus();
                return;
            }

            if (!exchangeFloor.value) {
                event.preventDefault();
                showMessage("Please select exchange floor.");
                exchangeFloor.focus();
                return;
            }

            if (!exchangeRoom.value) {
                event.preventDefault();
                showMessage("Please select exchange room.");
                exchangeRoom.focus();
                return;
            }

            if (!exchangeStudent.value) {
                event.preventDefault();
                showMessage("Please select exchange student.");
                exchangeStudent.focus();
                return;
            }
        } else {
            if (!requestedHostel.value) {
                event.preventDefault();
                showMessage("Please select requested hostel.");
                requestedHostel.focus();
                return;
            }

            if (hasElement(requestedFloor) && !requestedFloor.value) {
                event.preventDefault();
                showMessage("Please select requested floor.");
                requestedFloor.focus();
                return;
            }

            if (!requestedRoom.value) {
                event.preventDefault();
                showMessage("Please select requested room.");
                requestedRoom.focus();
                return;
            }
        }

        if (hasElement(reason) && reason.value.trim() === "") {
            event.preventDefault();
            showMessage("Please enter reason.");
            reason.focus();
            return;
        }

        
    }

    if (hasElement(moveRadio)) {
        moveRadio.addEventListener("change", toggleRequestType);
    }

    if (hasElement(exchangeRadio)) {
        exchangeRadio.addEventListener("change", toggleRequestType);
    }

    if (hasElement(requestedHostel)) {
        requestedHostel.addEventListener("change", () => {
            loadFloors(requestedHostel, requestedFloor, resetMoveRooms);

            if (!hasElement(requestedFloor)) {
                loadMoveRooms();
            }
        });
    }

    if (hasElement(requestedFloor)) {
        requestedFloor.addEventListener("change", loadMoveRooms);
    }

    if (hasElement(exchangeHostel)) {
        exchangeHostel.addEventListener("change", () => {
            loadFloors(exchangeHostel, exchangeFloor, resetExchangeRooms);
        });
    }

    if (hasElement(exchangeFloor)) {
        exchangeFloor.addEventListener("change", loadExchangeRooms);
    }

    if (hasElement(exchangeRoom)) {
        exchangeRoom.addEventListener("change", loadExchangeStudents);
    }

    if (hasElement(exchangeStudent)) {
        exchangeStudent.addEventListener("change", () => {
            showStudentPreview();
            syncExchangeAliases();
        });
    }

    if (hasElement(form)) {
        form.addEventListener("submit", function(event){

            validateForm(event);

            if(event.defaultPrevented){

                return;

            }

            const submitBtn = document.querySelector(".submit-btn");

            if(submitBtn){

                submitBtn.disabled = true;

                submitBtn.innerHTML =
                    '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';

            }

        });
    }

    resetMoveRooms();
    resetExchangeRooms();
    toggleRequestType();
});

document
.querySelectorAll(".flash")
.forEach((flash)=>{

    setTimeout(()=>{

        flash.style.opacity="0";

        flash.style.transform="translateY(-10px)";

        setTimeout(()=>{

            flash.remove();

        },400);

    },3500);

});