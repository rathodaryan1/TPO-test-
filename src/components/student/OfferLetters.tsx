import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Award, 
  Download, 
  Eye, 
  Calendar, 
  Building2,
  CheckCircle,
  FileText
} from 'lucide-react';
import { Company, OfferLetter } from '../../App';

interface OfferLettersProps {
  offers: OfferLetter[];
  companies: Company[];
}

export function OfferLetters({ offers, companies }: OfferLettersProps) {
  const getCompanyById = (companyId: string) => {
    return companies.find(c => c.id === companyId);
  };

  const handleDownload = (offer: OfferLetter) => {
    // Mock download functionality
    alert(`Downloading offer letter from ${getCompanyById(offer.companyId)?.name}`);
  };

  const handleView = (offer: OfferLetter) => {
    // Mock view functionality
    alert(`Opening offer letter from ${getCompanyById(offer.companyId)?.name}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl">Offer Letters</h1>
        <p className="text-gray-600 mt-1">Download and manage your job offer letters</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Offers</p>
                <p className="text-2xl font-bold">{offers.length}</p>
              </div>
              <Award className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Highest Package</p>
                <p className="text-2xl font-bold">
                  {offers.length > 0 
                    ? `₹${Math.max(...offers.map(o => {
                        const company = getCompanyById(o.companyId);
                        return company ? company.package / 100000 : 0;
                      })).toFixed(1)}L`
                    : '₹0L'
                  }
                </p>
              </div>
              <Building2 className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Latest Offer</p>
                <p className="text-2xl font-bold">
                  {offers.length > 0 
                    ? new Date(Math.max(...offers.map(o => new Date(o.uploadedAt).getTime()))).toLocaleDateString()
                    : 'N/A'
                  }
                </p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Offer Letters List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Your Offer Letters
          </CardTitle>
          <CardDescription>
            All your job offer letters in one place
          </CardDescription>
        </CardHeader>
        <CardContent>
          {offers.length > 0 ? (
            <div className="space-y-4">
              {offers.map(offer => {
                const company = getCompanyById(offer.companyId);
                if (!company) return null;

                return (
                  <div key={offer.id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-green-100 rounded-full">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="font-medium">{company.name}</h4>
                        <p className="text-sm text-gray-600">{company.industry}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>Package: ₹{(company.package / 100000).toFixed(1)}L</span>
                          <span>•</span>
                          <span>Uploaded: {new Date(offer.uploadedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="bg-green-600">
                        Selected
                      </Badge>
                      
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleView(offer)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        
                        <Button 
                          size="sm"
                          onClick={() => handleDownload(offer)}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Award className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Offer Letters Yet</h3>
              <p className="text-gray-600 mb-4">
                Your offer letters will appear here once you get selected by companies.
              </p>
              <p className="text-sm text-gray-500">
                Keep applying to job drives and showcase your best skills!
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Important Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
            <div>
              <p className="font-medium">Download and Save</p>
              <p className="text-sm text-gray-600">
                Always download and save your offer letters locally as backup.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
            <div>
              <p className="font-medium">Multiple Offers</p>
              <p className="text-sm text-gray-600">
                If you receive multiple offers, compare packages and choose wisely.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
            <div>
              <p className="font-medium">Acceptance Deadline</p>
              <p className="text-sm text-gray-600">
                Check the acceptance deadline mentioned in your offer letter.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
            <div>
              <p className="font-medium">Contact TPO</p>
              <p className="text-sm text-gray-600">
                Contact the Training & Placement Office for any queries regarding your offers.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}