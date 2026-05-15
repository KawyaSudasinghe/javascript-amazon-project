export function formatCurrency(priceCents){
    return (Math.round(priceCents)/100).toFixed(2);
}

/*export default formatCurrency;
if you use like this you can import the function without {}*/