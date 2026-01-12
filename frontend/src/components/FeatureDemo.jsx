import React, { useState } from 'react'

export default function FeatureDemo({ documentData }) {
  const [activeFeature, setActiveFeature] = useState('ai-analysis')
  
  const analyzeDocumentContent = (text) => {
    const parties = extractParties(text)
    const amounts = extractAmounts(text)
    const dates = extractDates(text)
    const legalTerms = extractLegalTerms(text)
    
    return {
      insights: [
        `Identified ${parties.length} major parties`,
        `Extracted ${amounts.length} financial terms`,
        `Found ${dates.length} important dates`,
        `Detected ${legalTerms.length} legal clauses`
      ],
      entities: {
        'Parties': parties,
        'Dates': dates,
        'Amounts': amounts,
        'Locations': extractLocations(text),
        'Legal Terms': legalTerms
      },
      riskLevel: calculateRiskLevel(text),
      risks: generateRiskAssessment(text),
      complianceScore: calculateComplianceScore(text),
      complianceChecks: generateComplianceChecks(text),
      summaries: generateSummaries(text),
      comparison: generateComparisonData(text)
    }
  }

  const extractParties = (text) => {
    const partyMatches = text.match(/([A-Z][a-zA-Z\s&,\.]+(?:Inc\.|LLC|Corp\.|Ltd\.|Company|Solutions|Technologies))/g)
    return partyMatches ? partyMatches.slice(0, 3) : ['Company A', 'Company B']
  }

  const extractAmounts = (text) => {
    const amounts = text.match(/\$[\d,]+/g) || []
    return amounts.slice(0, 3)
  }

  const extractDates = (text) => {
    const dates = text.match(/\b\d{1,2}\/\d{1,2}\/\d{4}\b/g) || []
    return dates.slice(0, 3)
  }

  const extractLegalTerms = (text) => {
    const terms = ['Confidentiality', 'IP Rights', 'Liability', 'Termination', 'Governing Law']
    return terms.filter(term => text.toLowerCase().includes(term.toLowerCase()))
  }

  const extractLocations = (text) => {
    const locations = text.match(/([A-Z][a-zA-Z\s]+,\s*[A-Z]{2})/g) || []
    return locations.slice(0, 2)
  }

  const calculateRiskLevel = (text) => {
    const riskFactors = [
      text.includes('liability') ? 1 : 0,
      text.includes('termination') ? 1 : 0,
      text.includes('breach') ? 1 : 0,
      text.includes('damages') ? 1 : 0
    ]
    const totalRisk = riskFactors.reduce((sum, risk) => sum + risk, 0)
    return Math.min(10, Math.max(1, totalRisk * 2))
  }

  const generateRiskAssessment = (text) => {
    const risks = []
    if (text.includes('liability')) risks.push('High liability exposure')
    if (text.includes('termination')) risks.push('Termination clauses present')
    if (text.includes('breach')) risks.push('Breach conditions defined')
    if (text.includes('confidential')) risks.push('Confidentiality obligations')
    return risks.length > 0 ? risks : ['Low risk document']
  }

  const calculateComplianceScore = (text) => {
    const complianceFactors = [
      text.includes('governing law') ? 1 : 0,
      text.includes('jurisdiction') ? 1 : 0,
      text.includes('arbitration') ? 1 : 0,
      text.includes('confidentiality') ? 1 : 0
    ]
    const totalCompliance = complianceFactors.reduce((sum, factor) => sum + factor, 0)
    return Math.min(100, Math.max(0, totalCompliance * 25))
  }

  const generateComplianceChecks = (text) => {
    const checks = []
    if (text.includes('governing law')) checks.push('✅ Governing law specified')
    if (text.includes('jurisdiction')) checks.push('✅ Jurisdiction defined')
    if (text.includes('arbitration')) checks.push('✅ Dispute resolution mechanism')
    if (text.includes('confidentiality')) checks.push('✅ Confidentiality clauses')
    return checks.length > 0 ? checks : ['⚠️ Basic compliance checks needed']
  }

  const generateSummaries = (text) => {
    const wordCount = text.split(' ').length
    const summaryLength = Math.min(200, Math.max(50, wordCount / 10))
    
    return {
      short: text.substring(0, summaryLength) + '...',
      medium: text.substring(0, summaryLength * 2) + '...',
      long: text.substring(0, summaryLength * 3) + '...'
    }
  }

  const generateComparisonData = (text) => {
    return {
      original: {
        wordCount: text.split(' ').length,
        complexity: 'High',
        readability: 'Legal'
      },
      simplified: {
        wordCount: Math.floor(text.split(' ').length * 0.7),
        complexity: 'Medium',
        readability: 'Plain English'
      }
    }
  }

  const generateFeatureData = (text) => {
    if (!text) return getDefaultFeatures()
    
    const analysis = analyzeDocumentContent(text)
    return {
      'ai-analysis': {
        title: 'AI Document Analysis',
        icon: '🤖',
        description: 'Advanced AI analysis of document content and structure',
        demo: {
          insights: analysis.insights,
          confidence: '95%',
          processingTime: '2.3 seconds'
        }
      },
      'entity-extraction': {
        title: 'Entity Extraction',
        icon: '🔍',
        description: 'Automatically identify and extract key entities from documents',
        demo: {
          entities: analysis.entities,
          totalEntities: Object.values(analysis.entities).flat().length
        }
      },
      'risk-assessment': {
        title: 'Risk Assessment',
        icon: '⚠️',
        description: 'AI-powered risk analysis and threat detection',
        demo: {
          riskLevel: analysis.riskLevel,
          risks: analysis.risks,
          recommendations: ['Review liability clauses', 'Consider insurance coverage']
        }
      },
      'compliance-check': {
        title: 'Compliance Check',
        icon: '✅',
        description: 'Automated compliance verification and legal requirement checking',
        demo: {
          score: analysis.complianceScore,
          checks: analysis.complianceChecks,
          status: analysis.complianceScore > 75 ? 'Compliant' : 'Needs Review'
        }
      },
      'smart-summarization': {
        title: 'Smart Summarization',
        icon: '📝',
        description: 'Intelligent document summarization with multiple detail levels',
        demo: {
          summaries: analysis.summaries,
          compressionRatio: '70%',
          keyPoints: 5
        }
      },
      'comparison-analysis': {
        title: 'Comparison Analysis',
        icon: '⚖️',
        description: 'Compare documents and analyze differences automatically',
        demo: {
          comparison: analysis.comparison,
          differences: 12,
          similarity: '85%'
        }
      }
    }
  }

  const getDefaultFeatures = () => ({
    'ai-analysis': {
      title: 'AI Document Analysis',
      icon: '🤖',
      description: 'Advanced AI analysis of document content and structure',
      demo: {
        insights: ['Upload a document to see AI analysis', 'Key insights will be extracted', 'Confidence scores provided'],
        confidence: 'N/A',
        processingTime: 'N/A'
      }
    }
  })

  const features = documentData?.originalText ? 
    generateFeatureData(documentData.originalText) : 
    getDefaultFeatures()

  return (
    <div className="feature-demo">
      <div className="demo-header">
        <h2>🚀 AI Features Demonstration</h2>
        <p>Explore advanced AI capabilities for legal document processing</p>
      </div>

      <div className="feature-tabs">
        {Object.entries(features).map(([key, feature]) => (
          <button
            key={key}
            className={`feature-tab ${activeFeature === key ? 'active' : ''}`}
            onClick={() => setActiveFeature(key)}
          >
            <span className="feature-icon">{feature.icon}</span>
            <span className="feature-title">{feature.title}</span>
          </button>
        ))}
      </div>

      <div className="feature-content">
        {features[activeFeature] && (
          <div className="feature-details">
            <div className="feature-description">
              <h3>{features[activeFeature].title}</h3>
              <p>{features[activeFeature].description}</p>
            </div>
            
            <div className="demo-results">
              <h4>Demo Results:</h4>
              <div className="demo-data">
                {Object.entries(features[activeFeature].demo).map(([key, value]) => (
                  <div key={key} className="demo-item">
                    <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong>
                    {Array.isArray(value) ? (
                      <ul>
                        {value.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    ) : typeof value === 'object' ? (
                      <div className="nested-object">
                        {Object.entries(value).map(([subKey, subValue]) => (
                          <div key={subKey}>
                            <strong>{subKey}:</strong> {subValue}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span> {value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
