document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chatMessages');
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendButton');

    // Function to add a message to the chat
    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">${message}</div>
            <div class="message-time">${time}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }

    // Function to handle bot responses
    function getBotResponse(message) {
        const msg = message.toLowerCase().trim();
        
        if (msg === 'hi' || msg === 'hello' || msg === 'hey') {
            return "Hello! 😊";
        } else if (msg.includes('how are you')) {
            return "I'm good! How can I help you?";
        } else if (msg === '') {
            return "";
        } else {
            return "Nice message 👍";
        }
    }

    // Function to handle sending a message
    function sendMessage() {
        const message = messageInput.value.trim();
        if (message === '') return;
        
        // Add user message
        addMessage(message, true);
        messageInput.value = '';
        
        // Simulate bot typing
        setTimeout(() => {
            const response = getBotResponse(message);
            if (response) {
                addMessage(response, false);
            }
        }, 500);
    }

    // Function to auto-scroll to the latest message
    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Event Listeners
    sendButton.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Initial scroll to bottom
    scrollToBottom();
});
