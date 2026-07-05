function generateResumeText(profile, tone = 'Professional') {
    const rawText = profile?.rawText?.trim()
    const name = profile?.name?.trim() || 'Your Name'
    const email = profile?.email?.trim() || 'your@email.com'
    const mobile = profile?.mobile?.trim() || 'Not provided'
    const location = profile?.location?.trim() || 'Not provided'
    const linkedin = profile?.linkedin?.trim() || 'Not provided'
    const secondaryPercentage = profile?.secondaryPercentage?.trim() || 'Not provided'
    const summary = profile?.summary?.trim() || 'A motivated professional with a strong track record.'
    const experienceLines = (profile?.experience || '')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
    const skills = (profile?.skills || 'Communication, Teamwork, Problem Solving').trim()
    const education = (profile?.education || 'Secondary School: Not provided').trim()
    const projects = (profile?.projects || 'Built impactful web and software solutions').trim()
    const certifications = (profile?.certifications || 'Relevant coursework and certifications').trim()

    const sections = [
        `${name}`,
        'Contact',
        `Email: ${email}`,
        `Mobile: ${mobile}`,
        `Location: ${location}`,
        `LinkedIn / Portfolio: ${linkedin}`,
        `Secondary School Percentage: ${secondaryPercentage}`,
        '',
        'Professional Summary',
        summary,
        '',
        'Experience'
    ]

    if (rawText) {
        sections.push(rawText)
    } else if (experienceLines.length > 0) {
        sections.push(...experienceLines.map((line) => `- ${line}`))
    } else {
        sections.push('- Experience details will appear here.')
    }

    sections.push('', 'Skills', skills, '', 'Education', education, '', 'Projects', projects, '', 'Certifications', certifications, '', `Tone: ${tone}`)

    return sections.join('\n')
}

module.exports = { generateResumeText }
