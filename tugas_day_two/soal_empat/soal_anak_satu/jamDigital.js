function updateJamDigital() {
            const now = new Date();
            $("#jam").text(String(now.getHours()).padStart(2, "0"));
            $("#menit").text(String(now.getMinutes()).padStart(2, "0"));
            $("#detik").text(String(now.getSeconds()).padStart(2, "0"));
            $("#am-pm").text(now.getHours() >= 12 ? "PM" : "AM");
            $("#tanggal").text(now.toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));
        }
        setInterval(updateJamDigital, 1000);