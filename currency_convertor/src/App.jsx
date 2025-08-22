import InputBox from "./InputBox.jsx";
import "./index.css";
import { useState,useEffect } from "react";
import { useCurrencyInfo } from "./useCurrencyInfo.js";
function App() {
const [from,setFrom] = useState("USD");
const [to,setTo] = useState("INR");
const [convertedAmount,setConvertedAmount] = useState(0);
const [amount,setAmount] = useState("100");
const [currencies,setCurrencies] = useState([]);
  // Function to handle conversion
const handleConvert = async (e) => {
  e.preventDefault();
  const data = await useCurrencyInfo(from, to);
  setConvertedAmount(data[to]*Number(amount));
  console.log(data[to]*Number(amount))
};    

// Populate currency options
useEffect(() => {
  (async () => {
    const data = await useCurrencyInfo(from);
    setCurrencies(Object.keys(data)); 
      })();
}, [from,to]);

  return (
    <div className="fixed mx-50 my-5 p-1 shadow-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl">
      < div className=" bg-blue-400 sm:p-10 m-0.7 rounded-xl">
        <InputBox label="from" className="w-full rounded-lg" amount={amount} onAmountChange={setAmount} currency={from} onCurrencyChange={setFrom} currencyOptions={currencies}/>{console.log(amount,"<--")}
        <hr></hr>
        <InputBox label="to  " className="w-full rounded-lg" amount = {convertedAmount} amountDisabled={true} currency={to} onCurrencyChange={setTo} currencyOptions={currencies}></InputBox>
      <button className="w-full rounded-lg bg-blue-600 mx-2 my-2" onClick={handleConvert}>convert {from} to {to}</button> 
      </div>
       
    </div>
  );
}

export default App;
