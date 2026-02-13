function Status({ isOnline }) {
return<p>{isOnline ? "🟢 Онлайн" : "🔴 Офлайн"}</p>;
}

export default Status;