import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api"
import { useContext, useState } from "react"
import { InterviewContext } from "../interview.context"

export const useInterview = () => {

    const context = useContext(InterviewContext)

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context
    const [pdfLoading, setPdfLoading] = useState(false)

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            if (!response?.interviewReport) {
                throw new Error(response?.message || "No report was returned by the server")
            }
            setReport(response.interviewReport)
        } catch (error) {
            console.error("Interview generation failed:", error)
            throw error
        } finally {
            setLoading(false)
        }

        return response.interviewReport
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.error("Failed to fetch report:", error)
        } finally {
            setLoading(false)
        }
        return response?.interviewReport ?? null
    }

    const getReports = async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.error("Failed to fetch reports:", error)
        } finally {
            setLoading(false)
        }

        return response?.interviewReports ?? []
    }

    const getResumePdf = async (interviewReportId) => {
        setPdfLoading(true)
        try {
            const data = await generateResumePdf({ interviewReportId })
            if (!data || !data.html) {
                throw new Error("No HTML returned for PDF generation")
            }

            // Create a hidden iframe to properly parse the full HTML document (including head/styles)
            const iframe = document.createElement("iframe")
            iframe.style.position = "absolute"
            iframe.style.width = "210mm" // Standard A4 width
            iframe.style.height = "297mm" 
            iframe.style.left = "-9999px"
            document.body.appendChild(iframe)

            const doc = iframe.contentWindow.document
            doc.open()
            doc.write(data.html)
            doc.close()

            // Wait a moment for any CSS/fonts inside the iframe to render
            await new Promise(resolve => setTimeout(resolve, 500))

            // Dynamically import html2pdf to avoid bundle bloat
            const html2pdf = (await import('html2pdf.js')).default

            // Configure and generate the PDF
            const opt = {
                margin:       12, // 12mm as requested by original AI prompt
                filename:     `resume_${interviewReportId}.pdf`,
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true },
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            await html2pdf().from(doc.documentElement).set(opt).save()

            // Clean up
            document.body.removeChild(iframe)
        } catch (error) {
            console.error("Failed to download PDF:", error)
        } finally {
            setPdfLoading(false)
        }
    }

    return { loading, pdfLoading, report, reports, generateReport, getReportById, getReports, getResumePdf }
}