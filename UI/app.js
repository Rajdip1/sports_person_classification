// --------- DROPZONE & CLASSIFICATION LOGIC ---------
Dropzone.autoDiscover = false;

function initDropzone() {
    let dz = new Dropzone("#dropzone", {
        url: "/",
        maxFiles: 1,
        addRemoveLinks: true,
        autoProcessQueue: false
    });

    dz.on("addedfile", function () {
        if (dz.files[1] != null) {
            dz.removeFile(dz.files[0]);
        }
    });

    dz.on("complete", function (file) {
        $.post("http://127.0.0.1:5000/classify_image", {
            image_data: file.dataURL
        }, function (data) {
            console.log("Response:", data);

            if (!data || data.length === 0) {
                $("#resultHolder").hide();
                $("#divClassTable").hide();
                $("#error").show();
                return;
            }

            $("#error").hide();

            // Find the best match based on highest probability score
            let bestMatch = data.reduce((a, b) =>
                Math.max(...a.class_probability) > Math.max(...b.class_probability) ? a : b
            );

            $("#resultHolder")
                .show()
                .html($(`[data-player="${bestMatch.class}"]`).html());

            $("#divClassTable").show();

            // Fill probability scores
            let classDictionary = bestMatch.class_dictionary;
            for (let personName in classDictionary) {
                let index = classDictionary[personName];
                let prob = bestMatch.class_probability[index];
                let elementName = "#score_" + personName;
                $(elementName).text(prob.toFixed(2) + " %");
            }
        });
    });

    $("#submitBtn").on("click", function () {
        dz.processQueue();
    });
}

// --------- THEME TOGGLE LOGIC ---------

function applyTheme(theme, withAnimation = true) {
    const body = document.body;
    const toggleBtn = document.getElementById("themeToggle");

    // Add a small fade animation class on body
    if (withAnimation) {
        body.classList.add("theme-fade");
        setTimeout(() => body.classList.remove("theme-fade"), 400);
    }

    body.setAttribute("data-theme", theme);

    if (toggleBtn) {
        // Add a small rotation/scale animation to icon
        if (withAnimation) {
            toggleBtn.classList.add("icon-spin");
            setTimeout(() => toggleBtn.classList.remove("icon-spin"), 400);
        }

        if (theme === "dark") {
            toggleBtn.innerHTML = `
                <span class="icon">☀️</span>
                <span class="label">Light mode</span>
            `;
        } else {
            toggleBtn.innerHTML = `
                <span class="icon">🌙</span>
                <span class="label">Dark mode</span>
            `;
        }
    }

    // Persist in localStorage
    localStorage.setItem("spc_theme", theme);
}

function initTheme() {
    // Find saved theme or use system preference
    let savedTheme = localStorage.getItem("spc_theme");

    if (!savedTheme) {
        if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
            savedTheme = "light";
        } else {
            savedTheme = "dark";
        }
    }

    // First time: apply WITHOUT animation so page doesn’t "flash"
    applyTheme(savedTheme, false);

    const toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            const currentTheme = document.body.getAttribute("data-theme") || "dark";
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            applyTheme(nextTheme, true);
        });
    }
}


// --------- DOCUMENT READY ---------

$(document).ready(function () {
    console.log("App ready");

    $("#error").hide();
    $("#resultHolder").hide();
    $("#divClassTable").hide();

    initTheme();
    initDropzone();
});
