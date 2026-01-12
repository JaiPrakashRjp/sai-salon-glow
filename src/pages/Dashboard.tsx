

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Search, User, X, Check } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyfV-mim8GdSnmDBzLElCWJzTRq3YyCMuJZuCSICOrzG5xNDhb99o39wDvuDlzrO70/exec'

// ✅ FIXED: Clean DD/MM/YYYY date format display
const formatDate = (dateString: string): string => {
  if (!dateString) return '';
  // If already in DD/MM/YYYY format, return as-is
  if (dateString.match(/^\d{2}\/\d{2}\/\d{4}$/)) {
    return dateString;
  }
  // Otherwise convert from other formats
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
   
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } catch {
    return dateString;
  }
};

interface Customer {
  name: string;
  service: string;
  whatsapp: string;
  phone: string;
  visitedDate: string;
}

const Dashboard = () => {
  const { toast } = useToast();
  const [activePanel, setActivePanel] = useState<'add' | 'search' | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResult, setSearchResult] = useState<Customer[] | null>(null);
  const [searchError, setSearchError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    service: '',
    lastVisit: '',
  });
  const [loading, setLoading] = useState(false);

  const addCustomerToSheet = useCallback(async (formData: any) => {
    setLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('action', 'addCustomer');
      formDataToSend.append('name', formData.name);
      formDataToSend.append('service', formData.service);
      formDataToSend.append('whatsapp', formData.whatsapp || formData.phone);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('lastVisit', formData.lastVisit);

      const response = await fetch(WEB_APP_URL, { method: 'POST', body: formDataToSend });
      const result = await response.text();
      const data = JSON.parse(result);
     
      if (data.success) {
        toast({
          title: "✅ Customer Saved!",
          description: `${formData.name} added successfully!`
        });
        return true;
      } else {
        throw new Error(data.error || 'Save failed');
      }
    } catch (error: any) {
      toast({
        title: "❌ Save Failed",
        description: error.message || "Please try again",
        variant: "destructive"
      });
      console.error('Save error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const searchCustomerInSheet = useCallback(async (searchTerm: string) => {
    setLoading(true);
    setSearchError('');
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('action', 'searchCustomer');
      formDataToSend.append('searchTerm', searchTerm);

      const response = await fetch(WEB_APP_URL, { method: 'POST', body: formDataToSend });
      const result = await response.text();
      const data = JSON.parse(result);
     
      if (data.success && data.customers?.length > 0) {
        // ✅ Data is already sorted by Google Apps Script (newest first)
        // No need to sort again in frontend
        setSearchResult(data.customers);
        setSearchError('');
        toast({
          title: `✅ Found ${data.customers.length} visit(s)!`,
          description: "Showing most recent visits first"
        });
      } else {
        setSearchResult(null);
        setSearchError('No customer found with that search term');
        toast({
          title: "No Results",
          description: "No customer found with that search term",
          variant: "destructive"
        });
      }
    } catch (error) {
      setSearchResult(null);
      setSearchError('Search failed. Please try again.');
      toast({
        title: "❌ Search Failed",
        description: "Please try again",
        variant: "destructive"
      });
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const handleAddCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service) {
      toast({
        title: "❌ Error",
        description: "Name, phone & service are required!",
        variant: "destructive"
      });
      return;
    }
   
    const success = await addCustomerToSheet(formData);
    if (success) {
      setFormData({ name: '', phone: '', whatsapp: '', service: '', lastVisit: '' });
      setActivePanel(null);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      await searchCustomerInSheet(searchTerm);
    } else {
      toast({
        title: "⚠️ Empty Search",
        description: "Please enter a name, phone or WhatsApp number",
        variant: "destructive"
      });
    }
  };

  const handleCloseSearch = () => {
    setActivePanel(null);
    setSearchResult(null);
    setSearchError('');
    setSearchTerm('');
  };

  const handleCloseAdd = () => {
    setActivePanel(null);
    setFormData({ name: '', phone: '', whatsapp: '', service: '', lastVisit: '' });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Salon Dashboard
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              Manage your customers efficiently
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Dashboard Section */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
         
          {/* ============= MAIN MENU (Add / Search Buttons) ============= */}
          {!activePanel && (
            <div className="max-w-2xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               
                {/* Add Customer Button */}
                <motion.button
                  onClick={() => setActivePanel('add')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="service-card flex flex-col items-center justify-center py-12 cursor-pointer group"
                >
                  <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <UserPlus className="w-10 h-10 text-accent group-hover:text-accent-foreground" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2">Add Customer</h3>
                  <p className="text-sm text-muted-foreground">Add new customer visit</p>
                </motion.button>

                {/* Search Customer Button */}
                <motion.button
                  onClick={() => setActivePanel('search')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="service-card flex flex-col items-center justify-center py-12 cursor-pointer group"
                >
                  <div className="w-20 h-20 bg-gold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                    <Search className="w-10 h-10 text-gold group-hover:text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2">Search Customer</h3>
                  <p className="text-sm text-muted-foreground">Find visit history</p>
                </motion.button>
               
              </div>
            </div>
          )}

          {/* ============= ADD CUSTOMER FORM ============= */}
          <AnimatePresence>
            {activePanel === 'add' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="service-card p-8">
                 
                  {/* Form Header */}
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-heading text-2xl font-bold">Add New Customer</h3>
                    <button
                      onClick={handleCloseAdd}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      type="button"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                 
                  {/* Add Customer Form */}
                  <form onSubmit={handleAddCustomer} className="space-y-5">
                   
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="h-12"
                        placeholder="Priya Sharma"
                        disabled={loading}
                      />
                    </div>
                   
                    {/* Phone & WhatsApp */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          className="h-12"
                          placeholder="9876543210"
                          disabled={loading}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          WhatsApp Number
                        </label>
                        <Input
                          type="tel"
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          className="h-12"
                          placeholder="8123572272"
                          disabled={loading}
                        />
                      </div>
                    </div>
                   
                    {/* Service */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Service <span className="text-red-500">*</span>
                      </label>
                      <Input
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        required
                        className="h-12"
                        placeholder="Haircut, Keratin Treatment, Facial..."
                        disabled={loading}
                      />
                    </div>
                   
                    {/* Visited Date */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Visited Date
                      </label>
                      <Input
                        type="date"
                        value={formData.lastVisit}
                        onChange={(e) => setFormData({ ...formData, lastVisit: e.target.value })}
                        className="h-12"
                        disabled={loading}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Leave empty for today's date
                      </p>
                    </div>
                   
                    {/* Form Buttons */}
                    <div className="flex gap-4 pt-4">
                      <Button
                        type="submit"
                        className="flex-1 h-12 btn-hero"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="animate-spin mr-2">⏳</span>
                            Saving...
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4 mr-2" />
                            Save Customer
                          </>
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setFormData({ name: '', phone: '', whatsapp: '', service: '', lastVisit: '' })}
                        className="h-12 px-6"
                        disabled={loading}
                      >
                        Clear
                      </Button>
                    </div>
                   
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ============= SEARCH CUSTOMER SECTION ============= */}
          <AnimatePresence>
            {activePanel === 'search' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="max-w-4xl mx-auto"
              >
               
                {/* Search Box */}
                <div className="service-card p-8 mb-8">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-heading text-2xl font-bold">Search Customer</h3>
                    <button
                      onClick={handleCloseSearch}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      type="button"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                 
                  <form onSubmit={handleSearch} className="flex gap-4">
                    <Input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search by name, phone or WhatsApp..."
                      className="h-12 flex-1"
                      disabled={loading}
                    />
                    <Button
                      type="submit"
                      className="h-12 btn-hero px-8"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="animate-spin mr-2">⏳</span>
                          Searching...
                        </>
                      ) : (
                        <>
                          <Search className="w-4 h-4 mr-2" />
                          Search
                        </>
                      )}
                    </Button>
                  </form>
                </div>

                {/* ============= SEARCH RESULTS ============= */}
                {searchResult && searchResult.length > 0 && (
                  <div className="space-y-4">
                    <div className="text-center mb-6">
                      <p className="text-sm text-muted-foreground">
                        Found <span className="font-bold text-accent">{searchResult.length}</span> visit(s) •
                        <span className="ml-1">Most recent visit first</span>
                      </p>
                    </div>
                   
                    {searchResult.map((customer, index) => (
                      <motion.div
                        key={`${customer.phone}-${customer.visitedDate}-${index}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="service-card p-6 hover:shadow-xl transition-all border border-border"
                      >
                       
                        {/* Customer Name Header */}
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                          <h5 className="font-heading font-bold text-xl flex items-center gap-3">
                            <User className="w-6 h-6 text-accent" />
                            {customer.name}
                          </h5>
                          {/* Visit Badge */}
                        
                        </div>
                       
                        {/* Customer Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                         
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground w-24 font-medium">Service:</span>
                            <span className="font-semibold">{customer.service}</span>
                          </div>
                         
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground w-24 font-medium">Phone:</span>
                            <span className="font-semibold">{customer.phone}</span>
                          </div>
                         
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground w-24 font-medium">WhatsApp:</span>
                            <span className="font-semibold">{customer.whatsapp}</span>
                          </div>
                         
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground w-24 font-medium">Visited:</span>
                            <span className="font-bold text-accent text-base">
                              {formatDate(customer.visitedDate)}
                            </span>
                          </div>
                         
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* ============= NO RESULTS / ERROR ============= */}
                {searchError && !searchResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="service-card p-8 bg-muted text-center"
                  >
                    <div className="mb-4">
                      <User className="w-16 h-16 mx-auto text-muted-foreground opacity-50 mb-4" />
                      <p className="text-lg font-semibold mb-2">No Customer Found</p>
                      <p className="text-sm text-muted-foreground">
                        No customer found with "{searchTerm}"
                      </p>
                    </div>
                    <Button
                      onClick={() => {
                        setActivePanel('add');
                        setSearchError('');
                        setSearchTerm('');
                      }}
                      className="mt-4 btn-gold"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Add New Customer
                    </Button>
                  </motion.div>
                )}
               
              </motion.div>
            )}
          </AnimatePresence>
         
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;