export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'rounded border-orange-500/20 bg-slate-800 text-orange-600 shadow-sm focus:ring-orange-500 focus:ring-offset-slate-950 ' +
                className
            }
        />
    );
}
