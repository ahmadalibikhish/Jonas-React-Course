export default function Loader() {
    const spinnerStyle = {
        width: '50px',
        height: '50px',
        border: '5px solid #e3e3e3',
        borderTop: '5px solid #949494ff',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
    };

    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '10px',
        alignItems: 'center',
        minHeight: '25vh',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
    };

    const textStyle = {
        color: '#666',
        fontSize: '16px',
    };

    return (
        <div style={containerStyle}>
            <div style={spinnerStyle}></div>
            <div style={textStyle}>Loading...</div>
        </div>
    );
}
