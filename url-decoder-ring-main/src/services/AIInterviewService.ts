import { useState, useCallback } from 'react';

export interface UserProfile {
  age: number;
  purpose: 'turismo' | 'negocios' | 'familia' | 'medico';
  financialStatus: 'low' | 'medium' | 'high';
  previousDenials: number;
  employment: 'empleado' | 'independiente' | 'desempleado';
  maritalStatus: 'soltero' | 'casado' | 'divorciado';
  hasChildren: boolean;
  travelHistory: string[];
  englishLevel: 'none' | 'basic' | 'intermediate' | 'advanced';
}

export interface AnalysisResult {
  confidence: number;
  relevanceScore: number;
  feedback: string;
  improvementAreas: string[];
  riskFactors: string[];
  nextRecommendations: string[];
}

export class AIInterviewService {
  private static questionBank = {
    purpose: [
      {
        question: "¿Cuál es el propósito específico de su viaje a Estados Unidos?",
        context: "Sea claro y específico. Evite respuestas ambiguas.",
        expectedKeywords: ["turismo", "conocer", "visitar", "vacaciones", "pasear"],
        redFlags: ["trabajar", "buscar empleo", "estudiar", "quedarme", "vivir"],
        followUp: {
          tourism: "¿Qué lugares específicos planea visitar?",
          business: "¿Con qué empresa o personas se reunirá?",
          family: "¿Qué familiares va a visitar y cuál es su estatus?"
        }
      }
    ],
    financial: [
      {
        question: "¿Cómo va a financiar su viaje y estadía en Estados Unidos?",
        context: "Demuestre solvencia financiera propia y estabilidad.",
        expectedKeywords: ["ahorros", "trabajo", "salario", "banco", "ingresos"],
        redFlags: ["préstamo", "me van a enviar", "alguien paga", "empeñé"]
      }
    ],
    ties: [
      {
        question: "¿Qué vínculos tiene con República Dominicana que garanticen su regreso?",
        context: "Enfatice trabajo, familia, propiedades y responsabilidades.",
        expectedKeywords: ["trabajo", "familia", "casa", "responsabilidades", "empresa"],
        redFlags: ["nada", "no tengo", "sin compromisos"]
      }
    ]
  };

  static analyzeResponse(
    question: string, 
    response: string, 
    profile: UserProfile
  ): AnalysisResult {
    const cleanResponse = response.toLowerCase().trim();
    
    // Análisis de longitud
    const wordCount = cleanResponse.split(' ').length;
    let score = this.calculateLengthScore(wordCount);
    
    // Análisis de contenido por categoría
    const category = this.identifyQuestionCategory(question);
    const categoryAnalysis = this.analyzeCategorySpecific(cleanResponse, category);
    
    score += categoryAnalysis.score;
    
    // Análisis personalizado por perfil
    const profileBonus = this.calculateProfileBonus(cleanResponse, profile);
    score += profileBonus;
    
    // Detectar red flags
    const riskFactors = this.detectRiskFactors(cleanResponse, category);
    score -= riskFactors.length * 10;
    
    // Calcular confianza (separado del score de relevancia)
    const confidence = this.calculateConfidence(cleanResponse, wordCount);
    
    return {
      confidence: Math.max(0, Math.min(100, confidence)),
      relevanceScore: Math.max(0, Math.min(100, score)),
      feedback: this.generateContextualFeedback(score, riskFactors, category),
      improvementAreas: this.generateImprovementAreas(score, riskFactors, wordCount),
      riskFactors: riskFactors,
      nextRecommendations: this.generateNextSteps(score, profile)
    };
  }

  private static calculateLengthScore(wordCount: number): number {
    if (wordCount < 5) return 20; // Muy corta
    if (wordCount >= 5 && wordCount <= 15) return 60; // Adecuada
    if (wordCount >= 16 && wordCount <= 40) return 80; // Buena
    if (wordCount >= 41 && wordCount <= 80) return 90; // Excelente
    return 70; // Muy larga
  }

  private static identifyQuestionCategory(question: string): string {
    const q = question.toLowerCase();
    if (q.includes('propósito') || q.includes('viaje')) return 'purpose';
    if (q.includes('financiar') || q.includes('dinero')) return 'financial';
    if (q.includes('vínculos') || q.includes('regresar')) return 'ties';
    if (q.includes('tiempo') || q.includes('cuánto')) return 'duration';
    return 'general';
  }

  private static analyzeCategorySpecific(response: string, category: string): any {
    const analysis = { score: 0, insights: [] };
    
    switch (category) {
      case 'purpose':
        if (response.includes('turismo') || response.includes('conocer')) {
          analysis.score += 20;
          analysis.insights.push('Propósito claro de turismo');
        }
        if (response.includes('específico') || response.includes('disney')) {
          analysis.score += 15;
          analysis.insights.push('Menciona destinos específicos');
        }
        break;
        
      case 'financial':
        if (response.includes('ahorros') || response.includes('trabajo')) {
          analysis.score += 25;
          analysis.insights.push('Fuente de ingresos propia');
        }
        if (response.includes('banco') || response.includes('cuenta')) {
          analysis.score += 15;
          analysis.insights.push('Menciona respaldo bancario');
        }
        break;
        
      case 'ties':
        if (response.includes('familia') || response.includes('hijos')) {
          analysis.score += 20;
          analysis.insights.push('Vínculos familiares fuertes');
        }
        if (response.includes('trabajo') || response.includes('empresa')) {
          analysis.score += 20;
          analysis.insights.push('Vínculos laborales');
        }
        break;
    }
    
    return analysis;
  }

  private static detectRiskFactors(response: string, category: string): string[] {
    const risks: string[] = [];
    
    // Red flags universales
    const universalFlags = ['trabajar', 'quedarme', 'vivir', 'illegal', 'sin papeles'];
    universalFlags.forEach(flag => {
      if (response.includes(flag)) {
        risks.push(`Menciona: "${flag}"`);
      }
    });
    
    // Red flags específicos por categoría
    if (category === 'financial') {
      const financialFlags = ['préstamo', 'deuda', 'empeñé', 'me van a enviar'];
      financialFlags.forEach(flag => {
        if (response.includes(flag)) {
          risks.push(`Riesgo financiero: "${flag}"`);
        }
      });
    }
    
    return risks;
  }

  private static calculateProfileBonus(response: string, profile: UserProfile): number {
    let bonus = 0;
    
    // Bonificaciones por perfil favorable
    if (profile.employment === 'empleado' && response.includes('trabajo')) {
      bonus += 10;
    }
    
    if (profile.hasChildren && response.includes('hijos')) {
      bonus += 15;
    }
    
    if (profile.previousDenials === 0) {
      bonus += 5; // Primera vez aplicando
    }
    
    return bonus;
  }

  private static calculateConfidence(response: string, wordCount: number): number {
    let confidence = 50; // Base
    
    // Factores que aumentan confianza
    if (wordCount >= 10 && wordCount <= 50) confidence += 20;
    if (response.includes('específico') || response.includes('exactamente')) confidence += 15;
    if (!response.includes('no sé') && !response.includes('tal vez')) confidence += 10;
    
    // Factores que reducen confianza
    if (response.includes('eh...') || response.includes('este...')) confidence -= 10;
    if (wordCount < 5) confidence -= 20;
    
    return confidence;
  }

  private static generateContextualFeedback(
    score: number, 
    riskFactors: string[], 
    category: string
  ): string {
    if (riskFactors.length > 0) {
      return `⚠️ Su respuesta contiene elementos que podrían generar dudas: ${riskFactors.join(', ')}. Reformule evitando estos términos.`;
    }
    
    if (score >= 80) {
      return `✅ Excelente respuesta para pregunta de ${category}. Muestra preparación y claridad.`;
    }
    
    if (score >= 60) {
      return `👍 Buena respuesta, pero puede ser más específica y detallada.`;
    }
    
    return `⚡ Su respuesta necesita más desarrollo. Sea más específico y directo.`;
  }

  private static generateImprovementAreas(
    score: number, 
    riskFactors: string[], 
    wordCount: number
  ): string[] {
    const areas: string[] = [];
    
    if (wordCount < 5) {
      areas.push('Desarrolle más su respuesta con detalles específicos');
    }
    
    if (riskFactors.length > 0) {
      areas.push('Evite usar términos que puedan malinterpretarse');
    }
    
    if (score < 60) {
      areas.push('Practique respuestas más estructuradas y convincentes');
    }
    
    return areas;
  }

  private static generateNextSteps(score: number, profile: UserProfile): string[] {
    const steps: string[] = [];
    
    if (score >= 80) {
      steps.push('Continúe con la siguiente pregunta');
      steps.push('Mantenga este nivel de preparación');
    } else {
      steps.push('Practique esta respuesta antes de continuar');
      steps.push('Revise los ejemplos recomendados');
    }
    
    return steps;
  }
}

export const useAIInterview = () => {
  const [currentProfile, setCurrentProfile] = useState<UserProfile | null>(null);
  
  const analyzeResponse = useCallback((question: string, response: string) => {
    if (!currentProfile) {
      throw new Error('Profile not set');
    }
    
    return AIInterviewService.analyzeResponse(question, response, currentProfile);
  }, [currentProfile]);
  
  return {
    setProfile: setCurrentProfile,
    analyzeResponse,
    currentProfile
  };
};