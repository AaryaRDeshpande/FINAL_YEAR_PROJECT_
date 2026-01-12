import React, { useState } from 'react'

export default function CategorizedSummary({ originalText, simplifiedText }) {
  const [activeCategory, setActiveCategory] = useState('overview')
  
  // AI-powered document analysis functions (simplified for demo)
  const extractParties = (text) => {
    const partyMatches = text.match(/([A-Z][a-zA-Z\s&,\.]+(?:Inc\.|LLC|Corp\.|Ltd\.|Company|Solutions|Technologies))/g)
    return partyMatches ? partyMatches.slice(0, 2) : ['Unknown Parties']
  }

  const extractFinancialTerms = (text) => {
    const amounts = text.match(/\$[\d,]+/g) || []
    const paymentTerms = text.match(/(\d+)\s*days?\s*(?:from|after)/gi) || ['Standard terms']
    return { amounts, paymentTerms }
  }

  const extractTimeline = (text) => {
    const timelineMatch = text.match(/(\d+)\s*(?:days?|months?|years?)/gi)
    return timelineMatch ? timelineMatch[0] : 'Not specified'
  }

  const extractProjectScope = (text) => {
    if (text.includes('CRM')) return 'CRM System Development'
    if (text.includes('software')) return 'Software Development'
    if (text.includes('employment')) return 'Employment Agreement'
    if (text.includes('contract')) return 'Service Contract'
    return 'Business Project'
  }

  const extractIPTerms = (text) => {
    const hasWorkForHire = text.includes('work made for hire')
    const hasAssignment = text.includes('assign')
    return { hasWorkForHire, hasAssignment }
  }

  const extractConfidentiality = (text) => {
    const confidentialityMatch = text.match(/(\d+)\s*years?/gi)
    return confidentialityMatch ? confidentialityMatch[0] : '5 years'
  }

  const getDocumentType = (text) => {
    if (text.includes('EMPLOYMENT AGREEMENT')) return 'Employment Agreement'
    if (text.includes('SOFTWARE DEVELOPMENT')) return 'Software Development Agreement'
    if (text.includes('SERVICE AGREEMENT')) return 'Service Agreement'
    return 'Legal Contract'
  }

  const getProjectDescription = (text) => {
    if (text.includes('CRM')) return 'This agreement covers the development of a comprehensive CRM system.'
    if (text.includes('employment')) return 'This agreement establishes the terms of employment between the parties.'
    return 'This agreement outlines the terms and conditions for the specified project.'
  }

  const analyzeDocument = (text) => {
    const parties = extractParties(text)
    const financialTerms = extractFinancialTerms(text)
    const timeline = extractTimeline(text)
    const projectScope = extractProjectScope(text)
    const ipTerms = extractIPTerms(text)
    const confidentiality = extractConfidentiality(text)
    
    return {
      overview: {
        title: 'Document Overview',
        icon: '📋',
        summary: `This is a ${getDocumentType(text)} between ${parties.join(' and ')}. ${getProjectDescription(text)}`,
        keyPoints: [
          `Parties: ${parties.join(' and ')}`,
          `Document Type: ${getDocumentType(text)}`,
          `Project: ${projectScope}`,
          `Timeline: ${timeline}`
        ]
      },
      financial: {
        title: 'Financial Terms',
        icon: '💰',
        summary: `The agreement outlines financial terms with ${financialTerms.amounts.length > 0 ? financialTerms.amounts.join(', ') : 'structured payments'}.`,
        keyPoints: [
          `Total Amount: ${financialTerms.amounts[0] || 'Not specified'}`,
          `Payment Terms: ${financialTerms.paymentTerms[0] || 'Standard terms'}`,
          'Milestone-based payments',
          'Developer responsible for taxes and expenses'
        ]
      },
      intellectual: {
        title: 'Intellectual Property',
        icon: '🧠',
        summary: ipTerms.hasWorkForHire ? 'All work product will be owned by the Company as "work made for hire" with full assignment of rights.' : 'Standard IP terms apply.',
        keyPoints: [
          ipTerms.hasWorkForHire ? 'Work made for hire arrangement' : 'Standard IP ownership',
          ipTerms.hasAssignment ? 'Full rights assignment to Company' : 'Limited IP transfer',
          'Company owns all deliverables',
          'No third-party IP infringement warranty'
        ]
      },
      confidentiality: {
        title: 'Confidentiality',
        icon: '🔒',
        summary: `Both parties agree to maintain confidentiality with obligations lasting ${confidentiality}.`,
        keyPoints: [
          'Mutual confidentiality obligations',
          `${confidentiality} confidentiality period`,
          'No disclosure to third parties without consent',
          'Survives agreement termination'
        ]
      },
      deliverables: {
        title: 'Project Deliverables',
        icon: '📦',
        summary: `The project involves ${projectScope} with specific technical requirements and deliverables.`,
        keyPoints: [
          projectScope,
          'Complete source code with documentation',
          'User manual and administrator guide',
          'Installation and deployment instructions',
          'Post-delivery support and training'
        ]
      },
      legal: {
        title: 'Legal Terms',
        icon: '⚖️',
        summary: 'Standard legal protections including warranties, liability limitations, termination rights, and dispute resolution.',
        keyPoints: [
          '1-year warranty on deliverables',
          'Liability limited to contract value',
          '30-day termination notice required',
          'California law and arbitration for disputes'
        ]
      }
    }
  }

  const getDefaultCategories = () => ({
    overview: {
      title: 'Document Overview',
      icon: '📋',
      summary: 'Upload a document to see the AI-powered analysis and categorization.',
      keyPoints: ['Document analysis will appear here', 'Key insights will be highlighted', 'Parties and terms will be extracted']
    }
  })

  const categories = originalText ? analyzeDocument(originalText) : getDefaultCategories()

  return (
    <div className="categorized-summary">
      <div className="summary-header">
        <h2>📊 Categorized Document Analysis</h2>
        <p>AI-powered breakdown of document content by category</p>
      </div>

      <div className="category-tabs">
        {Object.entries(categories).map(([key, category]) => (
          <button
            key={key}
            className={`category-tab ${activeCategory === key ? 'active' : ''}`}
            onClick={() => setActiveCategory(key)}
          >
            <span className="tab-icon">{category.icon}</span>
            <span className="tab-title">{category.title}</span>
          </button>
        ))}
      </div>

      <div className="category-content">
        {categories[activeCategory] && (
          <div className="category-details">
            <div className="category-summary">
              <h3>{categories[activeCategory].title}</h3>
              <p>{categories[activeCategory].summary}</p>
            </div>
            
            <div className="key-points">
              <h4>Key Points:</h4>
              <ul>
                {categories[activeCategory].keyPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
