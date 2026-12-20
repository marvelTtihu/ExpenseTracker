export default function Button({ onClick, label, className, icon }) {
    return(
        <button onClick={onClick} className={className}>
            {icon} {label} 
        </button>
    );
}