import $ from "jquery";
import { showFormula, typeset } from "../support/math";

// shared by the functions below
let completedFormula;

/**
 * A script for calculating the index of difficulty.
 */

/**
 * The distance to the target.
 * @type {number}
 */
let distance = 0;

/**
 * The input for the distance to the target.
 * @type {null}
 */
let distanceInput = null;

/**
 * The width of the target.
 * @type {number}
 */
let width = 0;

/**
 * The input for the width of the target.
 * @type {null}
 */
let widthInput = null;

/**
 * The calculated index of difficulty.
 * @type {number}
 */
let indexOfDifficulty = 0;

/**
 * The original formula.
 * Changing this formula requires changes in updateEquation().
 * @type {string}
 */
let originalFormula = `ID = \\log_{2}\\left({D \\over W}+1\\right)`;

/**
 * The div element for the result.
 * @type {null}
 */
let resultDiv = null;

$(document).ready(function () {
    distanceInput = document.getElementById("input-distance");
    widthInput = document.getElementById("input-width");
    resultDiv = document.getElementById("result-container");

    typeset(document.getElementById("fitts-law-calculator"));
    showFormula(document.getElementById("original-formula"), originalFormula);

    $("#fitts-law-calculator #calculate-button").on("click", calculateEquation);
    $("#fitts-law-calculator input").on("keypress", function (event) {
        // If enter key is pressed
        if (event.which == 13) {
            calculateEquation();
        }
    });
    // Show interactive once ready
    document.getElementById("fitts-law-calculator").classList.remove("d-none");
});

function calculateEquation(event) {
    resultDiv.classList.add("invisible");
    distance = distanceInput.value;
    width = widthInput.value;
    indexOfDifficulty = Math.log2(distance / width + 1);
    indexOfDifficulty = Number(indexOfDifficulty).toFixed(1);

    // Backslashes are escaped (doubled).
    completedFormula = `\\begin{equation}\\begin{aligned}
    ID &= \\log_{2}\\left({${distance} \\over ${width}}+1\\right) \\\\
    &= ${indexOfDifficulty}
    \\end{aligned}\\end{equation}`;

    showFormula(document.getElementById("result"), completedFormula);
    resultDiv.classList.remove("invisible");
}
