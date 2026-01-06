import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Search, Calendar, Phone, MessageSquare, User, FileText, X, Check } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface Customer {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  service: string;
  lastVisit: string;
  notes: string;
}

const Dashboard = () => {
  const { toast } = useToast();
  const [activePanel, setActivePanel] = useState<'add' | 'search' | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([
    { id: '1', name: 'Priya Sharma', phone: '9876543210', whatsapp: '9876543210', service: 'Bridal Makeup', lastVisit: '2024-01-05', notes: 'Prefers natural look' },
    { id: '2', name: 'Ananya Reddy', phone: '9123456789', whatsapp: '9123456789', service: 'Hair Colour', lastVisit: '2024-01-10', notes: 'Allergic to ammonia' },
  ]);
  const [searchPhone, setSearchPhone] = useState('');
  const [searchResult, setSearchResult] = useState<Customer | null>(null);
  const [searchError, setSearchError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    service: '',
    specificService: '',
    lastVisit: '',
    notes: '',
  });

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    const newCustomer: Customer = {
      id: Date.now().toString(),
      name: formData.name,
      phone: formData.phone,
      whatsapp: formData.whatsapp || formData.phone,
      service: formData.service + (formData.specificService ? ` - ${formData.specificService}` : ''),
      lastVisit: formData.lastVisit,
      notes: formData.notes,
    };
    setCustomers([...customers, newCustomer]);
    toast({
      title: "Customer Added!",
      description: `${formData.name} has been added successfully.`,
    });
    setFormData({ name: '', phone: '', whatsapp: '', service: '', specificService: '', lastVisit: '', notes: '' });
    setActivePanel(null);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = customers.find(c => c.phone === searchPhone || c.whatsapp === searchPhone);
    if (found) {
      setSearchResult(found);
      setSearchError('');
    } else {
      setSearchResult(null);
      setSearchError('Customer not found. Try another number or add a new customer.');
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium tracking-wide mb-6">
              Internal Tool
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Salon Dashboard
            </h1>
            <p className="text-cream-dark text-lg max-w-xl mx-auto">
              Manage customer records and track visits efficiently.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Actions */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          {!activePanel && (
            <AnimatedSection className="max-w-2xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.button
                  onClick={() => setActivePanel('add')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="service-card flex flex-col items-center justify-center py-12 cursor-pointer group"
                >
                  <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <UserPlus className="w-10 h-10 text-accent group-hover:text-accent-foreground" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2">Add New Customer</h3>
                  <p className="text-muted-foreground text-sm">Register a new client</p>
                </motion.button>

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
                  <p className="text-muted-foreground text-sm">Find existing records</p>
                </motion.button>
              </div>
            </AnimatedSection>
          )}

          {/* Add Customer Panel */}
          <AnimatePresence>
            {activePanel === 'add' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="service-card">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-heading text-2xl font-bold">Add New Customer</h3>
                    <button 
                      onClick={() => setActivePanel(null)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <form onSubmit={handleAddCustomer} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="h-12"
                        placeholder="Enter customer name"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Contact Number *</label>
                        <Input 
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          className="h-12"
                          placeholder="10-digit mobile"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">WhatsApp Number</label>
                        <Input 
                          type="tel"
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          className="h-12"
                          placeholder="Same as contact if empty"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Service Category</label>
                        <Select onValueChange={(value) => setFormData({ ...formData, service: value })}>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Hair">Hair</SelectItem>
                            <SelectItem value="Skin">Skin</SelectItem>
                            <SelectItem value="Makeup">Makeup</SelectItem>
                            <SelectItem value="Combination">Combination</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Specific Service</label>
                        <Input 
                          value={formData.specificService}
                          onChange={(e) => setFormData({ ...formData, specificService: e.target.value })}
                          className="h-12"
                          placeholder="e.g., Keratin Treatment"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Last Visited Date</label>
                      <Input 
                        type="date"
                        value={formData.lastVisit}
                        onChange={(e) => setFormData({ ...formData, lastVisit: e.target.value })}
                        className="h-12"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Notes</label>
                      <Textarea 
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Preferences, allergies, stylist choice..."
                        rows={3}
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button type="submit" className="flex-1 h-12 btn-hero">
                        <Check className="w-4 h-4 mr-2" />
                        Add Customer
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setFormData({ name: '', phone: '', whatsapp: '', service: '', specificService: '', lastVisit: '', notes: '' })}
                        className="h-12"
                      >
                        Clear Form
                      </Button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Search Panel */}
          <AnimatePresence>
            {activePanel === 'search' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="service-card mb-6">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-heading text-2xl font-bold">Search Customer</h3>
                    <button 
                      onClick={() => { setActivePanel(null); setSearchResult(null); setSearchError(''); }}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSearch} className="flex gap-4">
                    <Input 
                      type="tel"
                      value={searchPhone}
                      onChange={(e) => setSearchPhone(e.target.value)}
                      placeholder="Enter contact number"
                      className="h-12 flex-1"
                    />
                    <Button type="submit" className="h-12 btn-hero">
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </Button>
                  </form>
                </div>

                {/* Search Result */}
                {searchResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="service-card"
                  >
                    <h4 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
                      <User className="w-5 h-5 text-accent" />
                      Customer Details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                        <p className="font-medium">{searchResult.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Service(s)</p>
                        <p className="font-medium">{searchResult.service}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Contact Number</p>
                        <p className="font-medium flex items-center gap-2">
                          <Phone className="w-4 h-4 text-accent" />
                          {searchResult.phone}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">WhatsApp</p>
                        <p className="font-medium flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-green-600" />
                          {searchResult.whatsapp}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Last Visited</p>
                        <p className="font-medium flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-accent" />
                          {searchResult.lastVisit}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Notes</p>
                        <p className="font-medium flex items-start gap-2">
                          <FileText className="w-4 h-4 text-accent mt-0.5" />
                          {searchResult.notes || 'No notes'}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {searchError && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="service-card bg-muted text-center"
                  >
                    <p className="text-muted-foreground">{searchError}</p>
                    <Button 
                      onClick={() => { setActivePanel('add'); setSearchError(''); }}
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

          {/* Customer List */}
          {activePanel === 'search' && (
            <FadeIn delay={0.2}>
              <div className="max-w-4xl mx-auto mt-12">
                <h4 className="font-heading font-bold text-lg mb-6">All Customers ({customers.length})</h4>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-medium text-sm">Name</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Phone</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Service</th>
                        <th className="text-left py-3 px-4 font-medium text-sm">Last Visit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.map((customer) => (
                        <tr key={customer.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="py-3 px-4">{customer.name}</td>
                          <td className="py-3 px-4">{customer.phone}</td>
                          <td className="py-3 px-4">{customer.service}</td>
                          <td className="py-3 px-4">{customer.lastVisit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
