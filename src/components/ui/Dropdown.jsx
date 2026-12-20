export default function Dropdown({value, onChange, options, className}) {
    return(
        <select value={value} onChange={onChange} className={className}>
            {options.map((item) => (
                <option key={item} value={item}>
                    {item}
                </option>
            ))}
        </select>
    );
}
