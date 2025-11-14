import { FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      name: "SPCB Certificate",
      fileName: "SPCB_Certificate.pdf",
      description: "State Pollution Control Board Certification"
    },
    {
      id: 2,
      name: "CPCB Certificate",
      fileName: "CPCB_Certificate.pdf",
      description: "Central Pollution Control Board Certification"
    },
    {
      id: 3,
      name: "Udyam Registration Certificate", 
      fileName: "Udyam_Registration_Certificate.pdf",
      description: "Government of India Udyam Registration"
    },
    {
      id: 4,
      name: "CIPET Certificate Part A & B",
      fileName: "CIPET_PART_A_B.pdf",
      description: "Central Institute of Plastics Engineering & Technology Certification"
    },
    {
      id: 5,
      name: "CIPET Certificate Part C",
      fileName: "CIPET_PART_C.pdf",
      description: "Central Institute of Plastics Engineering & Technology Certification"
    },
    {
      id: 6,
      name: "Test Report 1",
      fileName: "Test_report_1.pdf",
      description: "Product Quality and Safety Test Report"
    },
    {
      id: 7,
      name: "Test Report 2",
      fileName: "Test_report_2.pdf",
      description: "Product Quality and Safety Test Report"
    },
    {
      id: 8,
      name: "Test Report 3",
      fileName: "Test_report_3.pdf",
      description: "Product Quality and Safety Test Report"
    }
  ];


  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Our Certificates
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ecowrap BioTech is certified and compliant with industry standards, 
            ensuring quality and sustainability in all our products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certificates.map((certificate) => (
            <Card key={certificate.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <FileText className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-xl">{certificate.name}</CardTitle>
                <p className="text-muted-foreground">{certificate.description}</p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* PDF Viewer */}
                <div className="w-full h-96 border rounded-lg overflow-hidden bg-gray-50">
                  <iframe
                    src={`/certificates/${certificate.fileName}#view=FitH&toolbar=0&navpanes=0`}
                    className="w-full h-full border-0"
                    title={certificate.name}
                    allow="fullscreen"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Section */}
        <div className="mt-16 text-center">
          <div className="bg-primary/5 rounded-lg p-8">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Certified Quality You Can Trust
            </h3>
            <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our certifications demonstrate our commitment to environmental responsibility, 
              quality standards, and regulatory compliance. Each certificate represents our 
              dedication to providing sustainable packaging solutions that meet the highest 
              industry standards.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Certificates;