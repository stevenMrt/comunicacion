class SapaCarameloBot {
    constructor() {
        this.isOpen = false;
        this.conversationHistory = [];
        this.userProfile = { name: null, interests: [], communicationStyle: null };
        
        this.responses = {
            'hola': '¡Hola! 🐸 Soy Sapa Caramelo, tu asistente de comunicación. ¿Cómo te llamas?',
            'comunicacion': 'La comunicación es mi especialidad 💬. Tipos principales:\n• Asertiva: Equilibrada y respetuosa\n• Pasiva: Evita conflictos\n• Agresiva: Impone ideas\n• Pasiva-agresiva: Indirecta\n¿Sobre cuál quieres saber más?',
            'asertiva': 'Comunicación asertiva ✨:\n• Expresas ideas con claridad\n• Respetas derechos ajenos\n• Estableces límites\n• Escuchas activamente\n¿Quieres tips prácticos?',
            'pasiva': 'Comunicación pasiva 😔:\n• Evita expresar necesidades\n• Teme al conflicto\n• Prioriza otros sobre sí mismo\n• Acumula resentimiento\n¿Te identificas con esto?',
            'agresiva': 'Comunicación agresiva 😡:\n• Impone sin considerar otros\n• Usa tono elevado\n• Interrumpe constantemente\n• Busca ganar siempre\n¿Quieres ser menos agresivo?',
            'cuentos': 'Mis 3 cuentos 📚:\n• Gisell: Historia de amor\n• Steven: Aventura de amistad\n• Santiago: Reflexión filosófica\n¿Cuál te interesa?',
            'funciones': 'Las 6 funciones del lenguaje 🔍:\n• Referencial: Informa\n• Emotiva: Expresa sentimientos\n• Conativa: Influye\n• Fática: Mantiene contacto\n• Metalingüística: Explica lenguaje\n• Poética: Crea belleza\n¿Quieres ejemplos?',
            'ayuda': 'Puedo ayudarte con 🎆:\n• Tipos de comunicación\n• Consejos prácticos\n• Ejercicios\n• Navegación del sitio\n• Análisis de situaciones\n¿Qué necesitas?',
            'consejos': 'Consejos de comunicación 💡:\n• Escucha más que hablas\n• Haz preguntas abiertas\n• Usa lenguaje corporal positivo\n• Sé empático\n• Practica paciencia\n¿Quieres más específicos?',
            'ejercicios': 'Ejercicios prácticos 🏋️:\n• Practica decir "no" asertivamente\n• Expresa quejas constructivas\n• Pide ayuda sin disculparte\n• Da feedback positivo\n¿Te guío en alguno?',
            'gracias': '¡De nada! 😊 Siempre es un placer ayudar en tu crecimiento comunicativo.'
        };
        
        this.createChatbot();
    }
    
    createChatbot() {
        // Chat Button
        const chatButton = document.createElement('div');
        chatButton.className = 'chat-button';
        chatButton.innerHTML = '🐸';
        chatButton.onclick = () => this.toggleChat();
        document.body.appendChild(chatButton);
        
        // Chat Container
        const chatContainer = document.createElement('div');
        chatContainer.className = 'chat-container';
        chatContainer.innerHTML = `
            <div class="chat-header">
                <div class="bot-avatar">🐸</div>
                <div class="bot-info">
                    <h4>Sapa Caramelo</h4>
                    <span>Asistente IA de Comunicación</span>
                </div>
                <button class="chat-close" onclick="sapaBot.toggleChat()">×</button>
            </div>
            <div class="chat-messages" id="chatMessages">
                <div class="bot-message">
                    ¡Hola! Soy Sapa Caramelo 🐸<br>
                    Tu asistente inteligente de comunicación.<br>
                    Puedo ayudarte con consejos, ejercicios y análisis.<br>
                    ¿Cómo te llamas?
                </div>
            </div>
            <div class="chat-input-container">
                <input type="text" id="chatInput" placeholder="Escribe tu mensaje..." onkeypress="if(event.key==='Enter') sapaBot.sendMessage()">
                <button onclick="sapaBot.sendMessage()">📤</button>
            </div>
        `;
        document.body.appendChild(chatContainer);
        
        this.chatContainer = chatContainer;
        this.messagesContainer = document.getElementById('chatMessages');
    }
    
    toggleChat() {
        this.isOpen = !this.isOpen;
        this.chatContainer.classList.toggle('open', this.isOpen);
    }
    
    sendMessage() {
        const input = document.getElementById('chatInput');
        const originalMessage = input.value.trim();
        const message = originalMessage.toLowerCase();
        
        if (!message) return;
        
        this.addMessage(originalMessage, 'user');
        input.value = '';
        
        this.showTypingIndicator();
        
        const delay = Math.min(message.length * 50 + 800, 2500);
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.getResponse(message);
            this.addMessage(response, 'bot');
        }, delay);
    }
    
    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'bot-message typing-indicator';
        typingDiv.innerHTML = 'Sapa Caramelo está escribiendo<span class="dots">...</span>';
        typingDiv.id = 'typing-indicator';
        this.messagesContainer.appendChild(typingDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    hideTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `${sender}-message`;
        
        const timestamp = new Date().toLocaleTimeString('es-ES', { 
            hour: '2-digit', minute: '2-digit' 
        });
        
        messageDiv.innerHTML = `
            <div class="message-content">${text}</div>
            <div class="message-time">${timestamp}</div>
        `;
        
        this.messagesContainer.appendChild(messageDiv);
        
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            messageDiv.style.transition = 'all 0.3s ease';
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 50);
        
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    getResponse(message) {
        this.conversationHistory.push({ user: message, timestamp: Date.now() });
        
        // Detectar nombre
        if (!this.userProfile.name && this.detectName(message)) {
            const name = this.extractName(message);
            this.userProfile.name = name;
            return `¡Qué nombre tan bonito, ${name}! 😊 ¿En qué puedo ayudarte hoy?`;
        }
        
        // Respuestas por palabras clave
        for (let key in this.responses) {
            if (message.includes(key)) {
                return this.responses[key];
            }
        }
        
        // Respuestas inteligentes por categorías
        if (this.containsWords(message, ['problema', 'dificultad', 'conflicto', 'pelea'])) {
            return 'Veo que tienes un desafío 🤔. ¿Es de comunicación asertiva, pasiva o agresiva? Puedo darte estrategias específicas.';
        }
        
        if (this.containsWords(message, ['trabajo', 'jefe', 'oficina', 'laboral', 'compañero'])) {
            return 'Comunicación laboral 💼. Te recomiendo ser asertivo pero respetuoso. ¿Quieres consejos específicos para el trabajo?';
        }
        
        if (this.containsWords(message, ['familia', 'pareja', 'amigos', 'relación', 'personal'])) {
            return 'Relaciones personales 💕. Requieren empatía y escucha activa. ¿Quieres técnicas específicas para mejorar tus relaciones?';
        }
        
        if (this.containsWords(message, ['miedo', 'nervios', 'ansiedad', 'timidez', 'vergüenza'])) {
            return 'Es normal sentir ansiedad al comunicarse 😔. Puedo enseñarte técnicas para ganar confianza. ¿Empezamos con ejercicios simples?';
        }
        
        if (this.containsWords(message, ['estudiar', 'aprender', 'mejorar', 'practicar', 'desarrollar'])) {
            return '¡Excelente actitud! 🎆 Te recomiendo:\n• Visitar el taller\n• Leer los cuentos\n• Practicar funciones del lenguaje\n¿Por dónde empezamos?';
        }
        
        if (this.containsWords(message, ['triste', 'deprimido', 'mal', 'horrible', 'terrible'])) {
            return 'Lamento que te sientas así 😢. Expresar sentimientos puede ayudar. ¿Te gustaría aprender sobre la función emotiva del lenguaje?';
        }
        
        if (this.containsWords(message, ['feliz', 'contento', 'bien', 'genial', 'excelente'])) {
            return '¡Me alegra saber que estás bien! 😊 Cuando estamos positivos, comunicamos mejor. ¿Quieres mantener esa energía en tus conversaciones?';
        }
        
        if (this.containsWords(message, ['no entiendo', 'confuso', 'explicar', 'aclarar'])) {
            return 'No te preocupes, la comunicación puede ser compleja 🤯. ¿Qué parte específica te gustaría que aclare? Puedo explicarlo de manera más simple.';
        }
        
        if (message.includes('?')) {
            return 'Gran pregunta 🤔. Para ayudarte mejor, ¿podrías ser más específico? Manejo comunicación, cuentos, funciones del lenguaje y consejos prácticos.';
        }
        
        // Respuestas contextuales basadas en historial
        if (this.conversationHistory.length > 2) {
            const recentTopics = this.conversationHistory.slice(-3).map(h => h.user).join(' ');
            
            if (recentTopics.includes('problema') && this.containsWords(message, ['sí', 'si', 'claro', 'exacto'])) {
                return 'Perfecto, entiendo tu situación 🤗. Vamos paso a paso. ¿Este problema es más frecuente en el trabajo, familia o amigos?';
            }
            
            if (recentTopics.includes('consejos') && this.containsWords(message, ['más', 'otros', 'adicionales'])) {
                return 'Claro, más consejos avanzados 🚀:\n• Usa la técnica del "sándwich" para críticas\n• Practica la escucha reflexiva\n• Aprende a parafrasear\n• Controla tu lenguaje corporal\n¿Quieres que profundice en alguno?';
            }
        }
        
        const smartResponses = [
            'Interesante perspectiva 🧠. ¿Podrías darme más contexto para ayudarte mejor?',
            'Como experta en comunicación 🐸, necesito más detalles. ¿Qué aspecto te interesa más?',
            'Excelente observación ✨. ¿Has explorado nuestro taller de comunicación asertiva?',
            'Me gusta tu curiosidad 💡. ¿Te gustaría que te guíe a alguna sección específica?',
            'Cada conversación es única 🌟. ¿Podrías contarme más sobre tu situación específica?'
        ];
        
        return smartResponses[Math.floor(Math.random() * smartResponses.length)];
    }
    
    detectName(message) {
        return /me llamo (\w+)|soy (\w+)|mi nombre es (\w+)|^(\w+)$/i.test(message);
    }
    
    extractName(message) {
        const match = message.match(/me llamo (\w+)|soy (\w+)|mi nombre es (\w+)/i);
        if (match) return match[1] || match[2] || match[3];
        if (/^\w+$/.test(message.trim())) return message.trim();
        return null;
    }
    
    containsWords(message, words) {
        return words.some(word => message.toLowerCase().includes(word.toLowerCase()));
    }
}

// Initialize chatbot
let sapaBot;
document.addEventListener('DOMContentLoaded', () => {
    sapaBot = new SapaCarameloBot();
});