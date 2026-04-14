package com.resume.screening.service;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.hwpf.HWPFDocument;
import org.apache.poi.hwpf.extractor.WordExtractor;

import java.io.*;

@Service
public class FileParsingService {

    /**
     * Parse uploaded file (PDF or TXT) and extract text content
     */
    public String parseResumeFile(MultipartFile file) throws IOException {
        String fileName = file.getOriginalFilename();
        
        if (fileName == null) {
            throw new IllegalArgumentException("File name cannot be null");
        }

        if (fileName.endsWith(".pdf")) {
            return parsePDF(file.getInputStream());
        } else if (fileName.endsWith(".txt")) {
            return parseTXT(file.getInputStream());
        } else if (fileName.endsWith(".docx")) {
            return parseDOCX(file.getInputStream());
        } else if (fileName.endsWith(".doc")) {
            return parseDOC(file.getInputStream());
        } else {
            throw new IllegalArgumentException("Unsupported file format. Please upload PDF, TXT, or DOCX files.");
        }
    }

    /**
     * Parse PDF file and extract text
     */
    private String parsePDF(InputStream inputStream) throws IOException {
        StringBuilder text = new StringBuilder();
        
        byte[] pdfBytes = inputStream.readAllBytes();
        try (PDDocument document = Loader.loadPDF(pdfBytes)) {
            PDFTextStripper stripper = new PDFTextStripper();
            text.append(stripper.getText(document));
        }
        
        return text.toString();
    }

    /**
     * Parse DOCX file
     */
    private String parseDOCX(InputStream inputStream) throws IOException {
        try (XWPFDocument document = new XWPFDocument(inputStream);
             XWPFWordExtractor extractor = new XWPFWordExtractor(document)) {
            return extractor.getText();
        }
    }

    /**
     * Parse DOC file
     */
    private String parseDOC(InputStream inputStream) throws IOException {
        try (HWPFDocument document = new HWPFDocument(inputStream);
             WordExtractor extractor = new WordExtractor(document)) {
            return extractor.getText();
        }
    }

    /**
     * Parse TXT file
     */
    private String parseTXT(InputStream inputStream) throws IOException {
        StringBuilder text = new StringBuilder();
        
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream))) {
            String line;
            while ((line = reader.readLine()) != null) {
                text.append(line).append("\n");
            }
        }
        
        return text.toString();
    }

    /**
     * Extract email from text
     */
    public String extractEmail(String text) {
        String emailRegex = "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}";
        java.util.regex.Pattern pattern = java.util.regex.Pattern.compile(emailRegex);
        java.util.regex.Matcher matcher = pattern.matcher(text);
        
        if (matcher.find()) {
            return matcher.group();
        }
        return "";
    }

    /**
     * Extract phone number from text
     */
    public String extractPhoneNumber(String text) {
        String phoneRegex = "(?:\\+?1[-.]?)?\\(?([0-9]{3})\\)?[-.]?([0-9]{3})[-.]?([0-9]{4})";
        java.util.regex.Pattern pattern = java.util.regex.Pattern.compile(phoneRegex);
        java.util.regex.Matcher matcher = pattern.matcher(text);
        
        if (matcher.find()) {
            return matcher.group();
        }
        return "";
    }

    /**
     * Extract candidate name (usually first line or after "Name:" label)
     */
    public String extractCandidateName(String text) {
        String[] lines = text.split("\n");
        
        for (String line : lines) {
            if (line.toLowerCase().contains("name:")) {
                return line.replace("name:", "").trim();
            }
        }
        
        // Return first non-empty line if no "Name:" label found
        for (String line : lines) {
            String trimmed = line.trim();
            if (!trimmed.isEmpty() && !trimmed.matches(".*@.*") && trimmed.length() > 2) {
                return trimmed;
            }
        }
        
        return "Unknown";
    }
}
