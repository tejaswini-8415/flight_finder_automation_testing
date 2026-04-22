document.getElementById("flightForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let from = document.getElementById("from").value.trim();
    let to = document.getElementById("to").value.trim();

    // Validation
    if (from === "" || to === "") {
        document.getElementById("result").innerText = "Please fill all fields";
        return;
    }

    // Invalid input check (numbers/special chars)
    let regex = /^[A-Za-z\s]+$/;

    if (!regex.test(from) || !regex.test(to)) {
        document.getElementById("result").innerText = "Invalid input";
        return;
    }

    // Success message
    document.getElementById("result").innerText =
        `Flights available from ${from} to ${to}`;
});