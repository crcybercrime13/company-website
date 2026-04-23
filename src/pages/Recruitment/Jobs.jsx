import React from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Jobs = () => {
  const jobs = [
    { title: "Cyber Forensic Expert", location: "New Delhi", type: "Full Time" },
    { title: "Legal Advisor (Cyber Law)", location: "Remote", type: "Part Time" },
    { title: "Security Auditor", location: "Mumbai", type: "Contract" }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-extrabold text-primary mb-12">Recruitment</h1>
        <div className="space-y-6 max-w-4xl">
          {jobs.map((job, i) => (
            <Card key={i} className="p-8 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2">{job.title}</h3>
                <p className="text-gray-500 font-medium">{job.location} • {job.type}</p>
              </div>
              <Button>Apply Now</Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
