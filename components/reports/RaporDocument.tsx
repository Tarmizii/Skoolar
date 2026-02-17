"use client";

import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

// Register fonts if needed (using default Helvetica for now)
// Font.register({ family: 'Open Sans', src: '...' });

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
    fontSize: 10,
    lineHeight: 1.4,
  },
  
  // Header
  header: {
    marginBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#000',
    borderBottomStyle: 'solid',
    paddingBottom: 5,
    alignItems: 'center',
    textAlign: 'center',
  },
  schoolName: {
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  schoolAddress: {
    fontSize: 9,
    marginTop: 2,
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
    textTransform: 'uppercase',
  },

  // Student Info Grid
  studentInfoContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  infoColumn: {
    width: '50%',
    flexDirection: 'column',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  infoLabel: {
    width: 90,
    fontWeight: 'bold',
    fontSize: 9,
  },
  infoValue: {
    flex: 1,
    fontSize: 9,
  },

  // Table Styles (Collapsed Borders)
  table: {
    width: '100%',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: '#000',
    marginBottom: 15,
  },
  tableRow: {
    flexDirection: 'row',
  },
  // Table Cell Base
  tableCell: {
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#000',
    padding: 4,
    fontSize: 9,
    textAlign: 'left',
  },
  tableHeader: {
    fontWeight: 'bold',
    backgroundColor: '#f3f4f6',
    textAlign: 'center',
  },

  // Column Widths
  colNo: { width: '5%', textAlign: 'center' },
  colSubject: { width: '30%' },
  colKKM: { width: '10%', textAlign: 'center' },
  colScore: { width: '10%', textAlign: 'center' },
  colPredikat: { width: '10%', textAlign: 'center' },
  colDesc: { width: '35%', fontSize: 8 },

  // Section 
  sectionTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 4,
    marginTop: 8,
  },

  // Signatures
  signatureSection: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  signatureBlock: {
    width: '30%',
    textAlign: 'center',
  },
  signatureSpace: {
    height: 50,
  },
  signatureName: {
    fontWeight: 'bold',
    textDecoration: 'underline',
    marginTop: 40,
  },
  signatureRole: {
    fontSize: 9,
  },
});

interface Grade {
  subject: string;
  kkm: number;
  score: number;
  predikat: string;
  description: string;
}

interface Attendance {
  sakit: number;
  izin: number;
  alpa: number;
}

interface Extracurricular {
  name: string;
  score: string;
  description: string;
}

interface RaporProps {
  student: {
    name: string;
    nis: string;
    nisn: string;
    class: string;
    semester: string;
    academicYear: string;
  };
  grades: Grade[];
  attendance: Attendance;
  extracurriculars: Extracurricular[];
}

export const RaporDocument = ({ student, grades, attendance, extracurriculars }: RaporProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.schoolName}>SMA UNGGULAN SKOOLAR</Text>
        <Text style={styles.schoolAddress}>Jl. Pendidikan No. 123, Kota Pelajar, Indonesia</Text>
        <Text style={styles.schoolAddress}>Telp: (021) 1234567 | Email: info@skoolar.sch.id</Text>
      </View>

      <Text style={styles.title}>LAPORAN HASIL BELAJAR</Text>

      {/* STUDENT INFO GRID */}
      <View style={styles.studentInfoContainer}>
        <View style={styles.infoColumn}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nama Peserta Didik</Text>
            <Text style={styles.infoValue}>: {student.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>NIS / NISN</Text>
            <Text style={styles.infoValue}>: {student.nis} / {student.nisn}</Text>
          </View>
        </View>
        <View style={styles.infoColumn}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Kelas / Semester</Text>
            <Text style={styles.infoValue}>: {student.class} / {student.semester}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Tahun Pelajaran</Text>
            <Text style={styles.infoValue}>: {student.academicYear}</Text>
          </View>
        </View>
      </View>

      {/* A. PENGETAHUAN & KETERAMPILAN */}
      <Text style={styles.sectionTitle}>A. PENGETAHUAN DAN KETERAMPILAN</Text>
      <View style={styles.table}>
        {/* Header Row */}
        <View style={styles.tableRow} fixed>
          <Text style={[styles.tableCell, styles.tableHeader, styles.colNo]}>No</Text>
          <Text style={[styles.tableCell, styles.tableHeader, styles.colSubject]}>Mata Pelajaran</Text>
          <Text style={[styles.tableCell, styles.tableHeader, styles.colKKM]}>KKM</Text>
          <Text style={[styles.tableCell, styles.tableHeader, styles.colScore]}>Nilai</Text>
          <Text style={[styles.tableCell, styles.tableHeader, styles.colPredikat]}>Predikat</Text>
          <Text style={[styles.tableCell, styles.tableHeader, styles.colDesc]}>Deskripsi</Text>
        </View>

        {/* Data Rows */}
        {grades.map((grade, idx) => (
          <View style={styles.tableRow} key={idx} wrap={false}>
            <Text style={[styles.tableCell, styles.colNo]}>{idx + 1}</Text>
            <Text style={[styles.tableCell, styles.colSubject]}>{grade.subject}</Text>
            <Text style={[styles.tableCell, styles.colKKM]}>{grade.kkm}</Text>
            <Text style={[
                styles.tableCell, 
                styles.colScore, 
                { color: grade.score < grade.kkm ? 'red' : 'black' }
            ]}>
                {grade.score}
            </Text>
            <Text style={[styles.tableCell, styles.colPredikat]}>{grade.predikat}</Text>
            <Text style={[styles.tableCell, styles.colDesc]}>{grade.description}</Text>
          </View>
        ))}
      </View>

      {/* B. EKSTRAKURIKULER */}
      <Text style={styles.sectionTitle}>B. EKSTRAKURIKULER</Text>
      <View style={styles.table}>
         <View style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.tableHeader, { width: '5%', textAlign: 'center' }]}>No</Text>
            <Text style={[styles.tableCell, styles.tableHeader, { width: '30%' }]}>Kegiatan</Text>
            <Text style={[styles.tableCell, styles.tableHeader, { width: '15%', textAlign: 'center' }]}>Predikat</Text>
            <Text style={[styles.tableCell, styles.tableHeader, { width: '50%' }]}>Keterangan</Text>
        </View>
        {extracurriculars.length > 0 ? extracurriculars.map((ekskul, idx) => (
          <View style={styles.tableRow} key={idx}>
            <Text style={[styles.tableCell, { width: '5%', textAlign: 'center' }]}>{idx + 1}</Text>
            <Text style={[styles.tableCell, { width: '30%' }]}>{ekskul.name}</Text>
            <Text style={[styles.tableCell, { width: '15%', textAlign: 'center' }]}>{ekskul.score}</Text>
            <Text style={[styles.tableCell, { width: '50%' }]}>{ekskul.description}</Text>
          </View>
        )) : (
            <View style={styles.tableRow}>
               <Text style={[styles.tableCell, { width: '100%', textAlign: 'center', fontStyle: 'italic' }]}>Tidak ada data ekstrakurikuler</Text>
            </View>
        )}
      </View>

      {/* C. KETIDAKHADIRAN */}
      <Text style={styles.sectionTitle}>C. KETIDAKHADIRAN</Text>
      <View style={[styles.table, { width: '60%' }]}>
          <View style={styles.tableRow}>
            <Text style={[styles.tableCell, { width: '60%' }]}>Sakit</Text>
            <Text style={[styles.tableCell, { width: '40%', textAlign: 'center' }]}>{attendance.sakit} hari</Text>
          </View>
           <View style={styles.tableRow}>
            <Text style={[styles.tableCell, { width: '60%' }]}>Izin</Text>
            <Text style={[styles.tableCell, { width: '40%', textAlign: 'center' }]}>{attendance.izin} hari</Text>
          </View>
           <View style={styles.tableRow}>
            <Text style={[styles.tableCell, { width: '60%' }]}>Tanpa Keterangan</Text>
            <Text style={[styles.tableCell, { width: '40%', textAlign: 'center' }]}>{attendance.alpa} hari</Text>
          </View>
      </View>

      {/* SIGNATURES */}
      <View style={styles.signatureSection} wrap={false}>
          {/* Parent */}
          <View style={styles.signatureBlock}>
            <Text>Mengetahui,</Text>
            <Text>Orang Tua/Wali</Text>
            <Text style={styles.signatureName}>..........................</Text>
          </View>

          {/* Wali Kelas */}
           <View style={styles.signatureBlock}>
            <Text>Jakarta, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</Text>
            <Text>Wali Kelas</Text>
            <Text style={styles.signatureName}>Sri Handayani, S.Pd.</Text>
            <Text style={styles.signatureRole}>NIP. 19800101 200501 2 001</Text>
          </View>

           {/* Kepala Sekolah */}
           <View style={styles.signatureBlock}>
            <Text>Mengetahui,</Text>
            <Text>Kepala Sekolah</Text>
            <Text style={styles.signatureName}>Dr. Budi Santoso, M.Pd.</Text>
            <Text style={styles.signatureRole}>NIP. 19700505 199503 1 002</Text>
          </View>
      </View>

    </Page>
  </Document>
);
