import $ from "jquery";
import { gettext, interpolate } from "../support/i18n";

// shared by the functions below
let char, format, numUTF16BitsUsed, numUTF8BitsUsed, unicode_length_text;

$(document).ready(function () {
    $("#interactive-unicode-length-button").on("click", function () {
        var text = $("#interactive-unicode-length-text").val();
        numUTF8BitsUsed = utf8BitsUsed(text);
        numUTF16BitsUsed = utf16BitsUsed(text);
        $("#interactive-unicode-length-utf8").html(getUnicodeLengthText(numUTF8BitsUsed));
        $("#interactive-unicode-length-utf16").html(getUnicodeLengthText(numUTF16BitsUsed));
        $("#interactive-unicode-length-utf32").html(getUnicodeLengthText(text.length * 32));
    });
});

function getUnicodeLengthText(numBitsUsed) {
    format = gettext("%(num_bits_used)s bits");
    unicode_length_text = interpolate(format, { num_bits_used: numBitsUsed }, true);
    return unicode_length_text;
}

function utf16BitsUsed(str) {
    var total_bits = 0;
    for (var i = 0; i < str.length; i++) {
        char = str[i];
        var code = char.charCodeAt(0);
        if (code >= 0x00 && code <= 0xd7ff) {
            total_bits += 16;
        } else if (code >= 0xd800 && code <= 0xdbff) {
            // High surrogate
            total_bits += 16;
            // The next code unit must be the low surrogate
            i++;
            code = str.charCodeAt(i);
            if (code >= 0xdc00 && code <= 0xdfff) {
                // Low surrogate
                total_bits += 16;
            }
        }
    }
    return total_bits;
}

function utf8BitsUsed(str) {
    var total_bits = 0;
    for (var i = 0; i < str.length; i++) {
        var code = str.charCodeAt(i);
        if (code <= 0x7f) {
            total_bits += 8;
        } else if (code <= 0x7ff) {
            total_bits += 16;
        } else if (code >= 0xd800 && code <= 0xdbff) {
            // High surrogate
            total_bits += 16;
            // The next code point must be the low surrogate
            i++;
            code = str.charCodeAt(i);
            if (code >= 0xdc00 && code <= 0xdfff) {
                // Low surrogate
                total_bits += 16;
            }
        } else if (code < 0xffff) {
            total_bits += 24;
        } else {
            total_bits += 32;
        }
    }
    return total_bits;
}
