$(document).ready(function() {
  function calculateGST() {
    let amount = parseFloat($("#amount").val());
    let gstPercent = parseFloat($("#gst").val());

    if (!isNaN(amount) && !isNaN(gstPercent)) {
      let gstAmount = (amount * gstPercent) / 100;
      let totalAmount = amount + gstAmount;

      $("#actualAmount").text(amount.toFixed(2));
      $("#gstAmount").text(gstAmount.toFixed(2));
      $("#totalAmount").text(totalAmount.toFixed(2));
    } else {
      $("#actualAmount").text("0.00");
      $("#gstAmount").text("0.00");
      $("#totalAmount").text("0.00");
    }
  }

  // Trigger calculation on input or dropdown change
  $("#amount, #gst").on("input change", calculateGST);

  // Reset Button
  $("#resetBtn").click(function() {
    $("#amount").val("");
    $("#gst").val("");
    $("#actualAmount").text("0.00");
    $("#gstAmount").text("0.00");
    $("#totalAmount").text("0.00");
  });
});
