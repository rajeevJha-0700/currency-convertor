import "./index.css";
import { useId } from "react";
function InputBox({
  label,
  className,
  amountDisabled = false,
  amount ,
  onAmountChange,
  currencyOptions = [],
  currency,
  onCurrencyChange
}) {
  // Generate a unique ID for the input element
  const myAmountId = useId();
  return (
    <div className={`bg-green-300 text-sm flex ${className} m-2`}>
      <div className="mr-2 p-3">
        <label htmlFor={myAmountId} className="block">
          {label}
        </label>
        <input
          id={myAmountId}
          placeholder="Amount"
          type="number"
          min={0}
          disabled={amountDisabled}
          value={amount}
          onChange={(e) => {
              if(e.target.validity.valid) onAmountChange && onAmountChange((e.target.value));
            }}
        
        />
      </div>
      <div className="ml-2">
        <label className="block">currency type</label>
        <select value={currency} onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)} className=" bg-green-600 w-full rounded-lg">
          {currencyOptions.map((option) => (
            <option key={option} value={option}>
                {option}
            </option>
          ))}   
        </select>
      </div>
    </div>
  );
}

export default InputBox;
