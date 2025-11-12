// frontend/src/lib/api/assistant.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1';

class AssistantAPI {
  constructor() {
    this.client = axios.create({
      baseURL: `${API_BASE_URL}/assistant`,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    // Add auth token to requests if available
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  // Start a new conversation with the AI assistant
  async startConversation(patientData) {
    const response = await this.client.post('/conversation/start', {
      patientId: patientData.id,
      initialMessage: "I need help understanding my symptoms"
    });
    return response.data;
  }

  // Send a message to the AI assistant
  async sendMessage(conversationId, message, symptoms = []) {
    const response = await this.client.post('/conversation/message', {
      conversationId,
      message,
      symptoms,
      timestamp: new Date().toISOString()
    });
    return response.data;
  }

  // Get symptom analysis
  async analyzeSymptoms(symptoms) {
    const response = await this.client.post('/analyze-symptoms', {
      symptoms: symptoms.map(symptom => ({
        name: symptom.name,
        severity: symptom.severity,
        duration: symptom.duration,
        bodyPart: symptom.bodyPart,
        triggers: symptom.triggers || []
      }))
    });
    return response.data;
  }

  // Get specialist recommendations
  async getSpecialistRecommendations(analysisResult) {
    const response = await this.client.post('/recommend-specialists', {
      diagnosis: analysisResult.diagnosis,
      confidence: analysisResult.confidence,
      urgency: analysisResult.urgency,
      symptoms: analysisResult.symptoms
    });
    return response.data;
  }

  // Get conversation history
  async getConversationHistory(conversationId) {
    const response = await this.client.get(`/conversation/${conversationId}/history`);
    return response.data;
  }

  // End conversation and get summary
  async endConversation(conversationId) {
    const response = await this.client.post(`/conversation/${conversationId}/end`);
    return response.data;
  }

  // Get emergency assessment
  async assessEmergency(symptoms) {
    const response = await this.client.post('/emergency-assessment', {
      symptoms,
      timestamp: new Date().toISOString()
    });
    return response.data;
  }

  // Get available specialists by type
  async getAvailableSpecialists(specialtyType, location) {
    const response = await this.client.get('/specialists', {
      params: {
        specialty: specialtyType,
        location: location,
        availability: 'available'
      }
    });
    return response.data;
  }
}

// Create and export a single instance
const assistantAPI = new AssistantAPI();
export default assistantAPI;

// Named exports for specific functions if needed
export const {
  startConversation,
  sendMessage,
  analyzeSymptoms,
  getSpecialistRecommendations,
  getConversationHistory,
  endConversation,
  assessEmergency,
  getAvailableSpecialists
} = assistantAPI;
