export default function Dropdown({placeholder, value, onChange, options, className, required}) {
    return(
        <select value={value} onChange={onChange} className={className} required={required}>
            <option value="">{placeholder}</option>
            {options.map((item) => (
                <option key={item} value={item}>
                    {item}
                </option>
            ))}
        </select>
    );
}
