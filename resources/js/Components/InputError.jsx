export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p {...props} className={'text-[10px] font-bold uppercase tracking-wider text-red-500 bg-red-500/10 px-3 py-1 rounded-lg border border-red-500/20 ' + className}>
            {message}
        </p>
    ) : null;
}
