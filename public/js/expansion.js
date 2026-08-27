/* =========================================================
   GURSHAAN UNIVERSE — EXPANSION SYSTEMS
========================================================= */

console.log(
    "%cGURSHAAN EXPANSION SYSTEM ONLINE",
    "color:#a7ff4f;font-size:14px;font-weight:bold;"
);


/* =========================================================
   SECRET TERMINAL
========================================================= */

const terminalOverlay =
    document.getElementById("terminalOverlay");

const terminalInput =
    document.getElementById("terminalInput");

const terminalOutput =
    document.getElementById("terminalOutput");

const terminalForm =
    document.getElementById("terminalForm");

const terminalClose =
    document.getElementById("terminalClose");

const terminalLauncher =
    document.getElementById("terminalLauncher");


function openTerminal() {

    console.log("Opening terminal...");

    if (!terminalOverlay) {

        console.error(
            "Terminal overlay was not found."
        );

        return;
    }

    terminalOverlay.classList.add("open");

    terminalOverlay.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";


    setTimeout(() => {

        terminalInput?.focus();

    }, 100);

}


function closeTerminal() {

    if (!terminalOverlay) {
        return;
    }

    terminalOverlay.classList.remove(
        "open"
    );

    terminalOverlay.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";

}


/* =========================================================
   TERMINAL BUTTON
========================================================= */

terminalLauncher?.addEventListener(
    "click",
    openTerminal
);


terminalClose?.addEventListener(
    "click",
    closeTerminal
);


/* =========================================================
   CLICK OUTSIDE TO CLOSE
========================================================= */

terminalOverlay?.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            terminalOverlay
        ) {

            closeTerminal();

        }

    }
);


/* =========================================================
   KEYBOARD SHORTCUT
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        /*
            Escape closes terminal
        */

        if (
            event.key === "Escape"
        ) {

            closeTerminal();

            return;
        }


        /*
            Detect:
            `
            ~
            physical Backquote key
        */

        const terminalShortcut =

            event.key === "`" ||

            event.key === "~" ||

            event.code ===
            "Backquote";


        if (!terminalShortcut) {
            return;
        }


        /*
            Don't activate accidentally
            while typing somewhere else.
        */

        const typing =
            event.target.tagName ===
            "INPUT" ||

            event.target.tagName ===
            "TEXTAREA";


        if (
            typing &&
            !terminalOverlay
                ?.classList
                .contains("open")
        ) {

            return;

        }


        event.preventDefault();


        if (
            terminalOverlay
                ?.classList
                .contains("open")
        ) {

            closeTerminal();

        } else {

            openTerminal();

        }

    }
);


/* =========================================================
   PRINT TO TERMINAL
========================================================= */

function printTerminal(
    content,
    className = ""
) {

    if (!terminalOutput) {
        return;
    }


    const line =
        document.createElement("p");


    line.innerHTML =
        content;


    if (className) {

        line.className =
            className;

    }


    terminalOutput.appendChild(
        line
    );


    terminalOutput.scrollTop =
        terminalOutput.scrollHeight;

}


/* =========================================================
   TERMINAL NAVIGATION
========================================================= */

function terminalNavigate(
    selector
) {

    closeTerminal();


    setTimeout(() => {

        const destination =
            document.querySelector(
                selector
            );


        if (destination) {

            destination.scrollIntoView({
                behavior: "smooth"
            });

        } else {

            console.warn(
                `Section ${selector} not found.`
            );

        }

    }, 300);

}


/* =========================================================
   TERMINAL COMMANDS
========================================================= */

const terminalCommands = {


    help() {

        printTerminal(`
            <span>AVAILABLE COMMANDS</span>
            <br><br>

            help
            <br>

            about
            <br>

            whoami
            <br>

            projects
            <br>

            skills
            <br>

            education
            <br>

            contact
            <br>

            orbit
            <br>

            status
            <br>

            launch
            <br>

            secret
            <br>

            clear
        `);

    },


    about() {

        printTerminal(`
            <span>GURSHAAN DAULA</span>
            <br><br>

            Developer.
            Builder.
            Problem solver.
            <br><br>

            Occasionally turns
            normal websites into
            interactive universes
            for no particular reason.
        `);

    },


    whoami() {

        printTerminal(`
            USER:
            <span>
                GURSHAAN DAULA
            </span>

            <br>

            CLASS:
            DEVELOPER / BUILDER

            <br>

            BASE:
            BRITISH COLUMBIA

            <br>

            CURRENT MISSION:
            BUILD COOL STUFF
        `);

    },


    projects() {

        terminalNavigate(
            "#projects"
        );

    },


    skills() {

        terminalNavigate(
            "#skills"
        );

    },


    education() {

        terminalNavigate(
            "#education"
        );

    },


    contact() {

        terminalNavigate(
            "#contact"
        );

    },


    orbit() {

        terminalNavigate(
            "#playground"
        );

    },


    status() {

        const statuses = [

            "SYSTEM OPERATIONAL.",

            "PROBABLY DEBUGGING SOMETHING.",

            "ANIMATION COMPLEXITY: UNNECESSARY.",

            "CSS STABILITY: QUESTIONABLE.",

            "DATABASE STATUS: HOPEFULLY NORMALIZED.",

            "BUILDING SOMETHING THAT STARTED AS A SMALL IDEA."

        ];


        const status =
            statuses[
            Math.floor(
                Math.random() *
                statuses.length
            )
            ];


        printTerminal(
            `
            STATUS:
            <span>
                ${status}
            </span>
            `
        );

    },


    launch() {

        printTerminal(
            "INITIATING LAUNCH..."
        );


        setTimeout(
            () => {
                printTerminal("3...");
            },
            400
        );


        setTimeout(
            () => {
                printTerminal("2...");
            },
            800
        );


        setTimeout(
            () => {
                printTerminal("1...");
            },
            1200
        );


        setTimeout(
            () => {

                printTerminal(`
                    <span>ERROR:</span>
                    <br>
                    No rocket connected.
                `);

            },
            1800
        );

    },


    secret() {

        printTerminal(
            "ACCESSING CLASSIFIED FILE..."
        );


        setTimeout(
            () => {

                printTerminal(`
                    ACCESS DENIED.
                    <br><br>
                    Nice try.
                    <br><br>
                    Maybe the website itself
                    is listening...
                `);

            },
            900
        );

    },


    clear() {

        terminalOutput.innerHTML =
            "";

    }

};


/* =========================================================
   TERMINAL INPUT
========================================================= */

terminalForm?.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const command =
            terminalInput.value
                .trim()
                .toLowerCase();


        if (!command) {
            return;
        }


        printTerminal(
            `
            visitor@gd-universe:~$
            ${command}
            `,
            "terminal-command"
        );


        terminalInput.value =
            "";


        if (
            terminalCommands[
            command
            ]
        ) {

            terminalCommands[
                command
            ]();

        } else {

            printTerminal(
                `
                command not found:
                "${command}"
                <br>

                Type
                <span>help</span>
                for commands.
                `,
                "terminal-error"
            );

        }

    }
);


/* =========================================================
   PROJECT WARP TRANSITIONS
========================================================= */

const warpGate =
    document.getElementById(
        "warpGate"
    );

const warpMission =
    document.getElementById(
        "warpMission"
    );

const warpTitle =
    document.getElementById(
        "warpTitle"
    );


document
    .querySelectorAll(
        ".mission-link"
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const href =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !href ||
                    href === "#"
                ) {

                    return;

                }


                event.preventDefault();


                /*
                    If warp HTML isn't
                    available, just navigate.
                */

                if (!warpGate) {

                    window.location.href =
                        href;

                    return;

                }


                warpMission.textContent =
                    link.dataset.mission ||
                    "MISSION";


                warpTitle.textContent =
                    link.dataset.title ||
                    "UNKNOWN";


                warpGate.classList.add(
                    "active"
                );


                setTimeout(
                    () => {

                        window.location.href =
                            href;

                    },
                    1500
                );

            }
        );

    });


/* =========================================================
   DRAGGABLE ORBIT OBJECTS
========================================================= */

const gravityLab =
    document.getElementById(
        "gravityLab"
    );

const gravityReadout =
    document.getElementById(
        "gravityObject"
    );


document
    .querySelectorAll(
        ".gravity-object"
    )
    .forEach(object => {

        let dragging = false;

        let offsetX = 0;

        let offsetY = 0;


        object.addEventListener(
            "pointerdown",
            event => {

                if (!gravityLab) {
                    return;
                }


                dragging = true;


                object.classList.add(
                    "dragging"
                );


                object.setPointerCapture(
                    event.pointerId
                );


                const rect =
                    object.getBoundingClientRect();


                offsetX =
                    event.clientX -
                    rect.left;


                offsetY =
                    event.clientY -
                    rect.top;


                if (gravityReadout) {

                    gravityReadout.textContent =
                        object.dataset.object ||
                        "UNKNOWN";

                }

            }
        );


        object.addEventListener(
            "pointermove",
            event => {

                if (
                    !dragging ||
                    !gravityLab
                ) {

                    return;

                }


                const labRect =
                    gravityLab.getBoundingClientRect();


                const objectRect =
                    object.getBoundingClientRect();


                let x =
                    event.clientX -
                    labRect.left -
                    offsetX;


                let y =
                    event.clientY -
                    labRect.top -
                    offsetY;


                const maxX =
                    labRect.width -
                    objectRect.width;


                const maxY =
                    labRect.height -
                    objectRect.height;


                x =
                    Math.max(
                        0,
                        Math.min(
                            x,
                            maxX
                        )
                    );


                y =
                    Math.max(
                        0,
                        Math.min(
                            y,
                            maxY
                        )
                    );


                object.style.left =
                    `${x}px`;

                object.style.top =
                    `${y}px`;

                object.style.right =
                    "auto";

                object.style.bottom =
                    "auto";

            }
        );


        function stopDragging() {

            dragging = false;


            object.classList.remove(
                "dragging"
            );

        }


        object.addEventListener(
            "pointerup",
            stopDragging
        );


        object.addEventListener(
            "pointercancel",
            stopDragging
        );

    });


/* =========================================================
   SIDE QUEST TILT
========================================================= */

document
    .querySelectorAll(
        ".tilt-card"
    )
    .forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                if (
                    window.innerWidth <
                    900
                ) {

                    return;

                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateY =
                    (
                        x /
                        rect.width -
                        .5
                    ) * 5;


                const rotateX =
                    (
                        y /
                        rect.height -
                        .5
                    ) * -5;


                card.style.transform =
                    `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    `;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    `
                    perspective(900px)
                    rotateX(0deg)
                    rotateY(0deg)
                    `;

            }
        );

    });


/* =========================================================
   SECRET WORD EASTER EGG
========================================================= */

let secretBuffer = "";


document.addEventListener(
    "keydown",
    event => {

        /*
            Don't collect secret
            letters while typing.
        */

        if (
            event.target.tagName ===
            "INPUT" ||

            event.target.tagName ===
            "TEXTAREA"
        ) {

            return;

        }


        if (
            event.key.length !== 1
        ) {

            return;

        }


        secretBuffer +=
            event.key.toLowerCase();


        secretBuffer =
            secretBuffer.slice(-8);


        if (
            secretBuffer ===
            "gurshaan"
        ) {

            document.body.classList.toggle(
                "cosmic-overdrive"
            );


            secretBuffer = "";

        }

    }
);


/* =========================================================
   GD LOGO EASTER EGG
========================================================= */

const brandSymbol =
    document.querySelector(
        ".brand-symbol"
    );


let logoClicks = 0;

let logoResetTimer;


brandSymbol?.addEventListener(
    "click",
    event => {

        logoClicks++;


        clearTimeout(
            logoResetTimer
        );


        logoResetTimer =
            setTimeout(
                () => {

                    logoClicks = 0;

                },
                1500
            );


        if (
            logoClicks < 5
        ) {

            return;

        }


        event.preventDefault();


        logoClicks = 0;


        const alert =
            document.createElement(
                "div"
            );


        alert.textContent =
            "ALIEN SIGNAL DETECTED 👽";


        Object.assign(
            alert.style,
            {

                position:
                    "fixed",

                left:
                    "50%",

                top:
                    "50%",

                transform:
                    "translate(-50%, -50%)",

                zIndex:
                    "100000",

                padding:
                    "18px 25px",

                background:
                    "#a7ff4f",

                color:
                    "#050505",

                fontFamily:
                    '"DM Mono", monospace',

                fontSize:
                    "10px",

                letterSpacing:
                    "2px"

            }
        );


        document.body.appendChild(
            alert
        );


        setTimeout(
            () => {

                alert.remove();

            },
            1600
        );

    }
);


/* =========================================================
   INITIALIZATION CHECK
========================================================= */

console.log(
    "Terminal overlay:",
    terminalOverlay
);

console.log(
    "Terminal launcher:",
    terminalLauncher
);

console.log(
    "Gravity lab:",
    gravityLab
);