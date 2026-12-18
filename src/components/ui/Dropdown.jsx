export default function Dropdown({ label, value, onChange, options, labelClassName, selectClassName}) {
    return(
        <div>
            <label className={labelClassName}>{label}</label>
            
            <select value={value} onChange={onChange} className={selectClassName}>
                {options.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>
        </div>
    );
}
