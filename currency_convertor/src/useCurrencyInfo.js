export const useCurrencyInfo = async(from)=>{
   const url = `https://open.er-api.com/v6/latest/${from}`;
  const res = await fetch(url)
  const value = await res.json();
  return value.rates;
 
}