function calculateTotal(items) {
    console.log("Calculating total");
    console.log("SentinelPR quality verification");
    // Stage 4 quality-only verification

    debugger;

    let total = 0;

    for (const item of items) {
        total += item.price;
    }

    return total;
}
