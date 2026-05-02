import React, { useEffect, useRef, useState } from 'react'

const App = () => {

  const [msg, setMsg] = useState("")
  const [messages, setMessages] = useState([])
  const bottomRef = useRef()

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("chat"))
    if (saved) {
      setMessages(saved)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("chat", JSON.stringify(messages))
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessages = () => {
    if (!msg.trim()) return

    const newMessages = {
      id: Date.now(),
      text: msg,
      sender: "You"
    }

    setMessages((prev) => [...prev, newMessages])
    setMsg("")

    setTimeout(() => {
      const reply = {
        id: Date.now(),
        text: "Hello I am Bot",
        sender: "Bot"
      }
      setMessages((prev) => [...prev, reply])
    }, 1500)
  }

  return (
    <div style={styles.container}>

      <h2 style={styles.title}>💬 Chat App</h2>

      <div style={styles.chatBox}>
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              ...styles.message,
              ...(m.sender === "You" ? styles.you : styles.bot)
            }}
          >
            <span style={styles.sender}>{m.sender}</span>
            <div>{m.text}</div>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <div style={styles.inputBox}>
        <input
          type="text"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Type a message..."
          style={styles.input}
        />
        <button onClick={sendMessages} style={styles.button}>
          Send
        </button>
      </div>

    </div>
  )
}

const styles = {
  
  container: {
    maxWidth: "500px",
    height: "90vh",
    margin: "20px auto",
    display: "flex",
    flexDirection: "column",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 0px 10px black",
    overflow: "hidden",
    fontFamily: "Inter, system-ui, Arial, sans-serif"
  },

  title: {
    textAlign: "center",
    padding: "15px",
    background: "#6366f1",
    color: "white",
    margin: 0
  },

  chatBox: {
    flex: 1,
    padding: "15px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  message: {
    maxWidth: "70%",
    padding: "10px 14px",
    borderRadius: "12px",
    fontSize: "14px",
    lineHeight: "1.4"
  },

  you: {
    alignSelf: "flex-end",
    background: "#6366f1",
    color: "white"
  },

  bot: {
    alignSelf: "flex-start",
    background: "#e2e8f0",
    color: "#0f172a"
  },

  sender: {
    fontSize: "12px",
    fontWeight: "bold",
    display: "block",
    marginBottom: "2px"
  },

  inputBox: {
    display: "flex",
    borderTop: "1px solid #e2e8f0"
  },

  input: {
    flex: 1,
    padding: "12px",
    border: "none",
    outline: "none",
    fontSize: "14px"
  },

  button: {
    padding: "12px 18px",
    border: "none",
    background: "#6366f1",
    color: "white",
    cursor: "pointer"
  }
}

export default App