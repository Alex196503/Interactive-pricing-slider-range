document.addEventListener(('DOMContentLoaded'),()=>{
    let range = document.querySelector('#range');
    let span = document.querySelector('.text-secondary>span');
    let discountContainer = document.querySelector('.discount-table');
    let inputToggle = document.querySelector('.container-toggle>input');
    let pageViewContainer = document.querySelector('.section>.heading');
    let isYearly = false;
    let objects = [
        {pageview: '10K', amount: 8.00},
        {pageview: '50K', amount:12.00},
        {pageview: '100K', amount:16.00},
        {pageview: '500k', amount:24.00},
        {pageview: '1M', amount:36.00}
    ];
    range.addEventListener(('input'),()=>{
        let valueRange = Number(range.value);
        let min = Number(range.min);
        let max = Number(range.max);
        let percent = ((valueRange - min) / (max - min)) * 100;
        range.style.background = `linear-gradient(
        to right, var(--SoftCyan) ${min}%,
        var(--SoftCyan) ${percent}%,
        var(--EmptySliderBar) ${percent}%,
        var(--EmptySliderBar) ${max}%
        )`;
        updateTheRange();
    })
   function updateTheRange()
   {
        let value = Number(range.value);
        let curent;
        if(value >=0 && value <=20)
        {
            curent = objects[0];
        }
        else if(value >20 && value <=40)
        {
            curent = objects[1];
        }
        else if(value >40 && value <=60)
        {
            curent = objects[2];
        }
        else if(value >60 && value <=80)
        {
            curent = objects[3];
        }
        else {
            curent = objects[objects.length-1];
        }
        let price = curent.amount;
        if(isYearly)
        {
            price = price * 0.75;
        }
        pageViewContainer.innerHTML = `${curent.pageview} pageviews`;
        span.innerHTML = `$${price.toFixed(2)}`;
   }
   inputToggle.addEventListener(('change'),()=>{
    isYearly = inputToggle.checked ;
    isYearly ? discountContainer.innerHTML = '-25%' : discountContainer.innerHTML = '25% discount';
    discountContainer.classList.toggle('lowered', isYearly);
    updateTheRange();
   })
})