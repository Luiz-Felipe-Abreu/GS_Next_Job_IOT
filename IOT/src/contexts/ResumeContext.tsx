import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Resume } from '../types/resume';

interface ResumeContextData {
  resumes: Resume[];
  addResume: (resume: Omit<Resume, 'id' | 'createdAt'>) => void;
  updateResume: (id: string, resume: Partial<Resume>) => void;
  deleteResume: (id: string) => void;
  getResumeById: (id: string) => Resume | undefined;
}

const ResumeContext = createContext<ResumeContextData>({} as ResumeContextData);

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [resumes, setResumes] = useState<Resume[]>([]);

  const addResume = (resumeData: Omit<Resume, 'id' | 'createdAt'>) => {
    const newResume: Resume = {
      ...resumeData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    setResumes(prevResumes => [newResume, ...prevResumes]);
  };

  const updateResume = (id: string, resumeData: Partial<Resume>) => {
    setResumes(prevResumes =>
      prevResumes.map(resume =>
        resume.id === id ? { ...resume, ...resumeData } : resume
      )
    );
  };

  const deleteResume = (id: string) => {
    setResumes(prevResumes => prevResumes.filter(resume => resume.id !== id));
  };

  const getResumeById = (id: string) => {
    return resumes.find(resume => resume.id === id);
  };

  return (
    <ResumeContext.Provider
      value={{
        resumes,
        addResume,
        updateResume,
        deleteResume,
        getResumeById,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
