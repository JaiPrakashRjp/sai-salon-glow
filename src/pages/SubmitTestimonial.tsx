import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Send, CheckCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { submitTestimonial } from '@/utils/testimonial-utils';

const SubmitTestimonial = () => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: '',
        rating: 0,
        testimonial: '',
    });
    const [hoveredRating, setHoveredRating] = useState(0);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.testimonial || formData.rating === 0) {
            toast({
                title: '❌ Missing Information',
                description: 'Please fill in all fields and select a rating',
                variant: 'destructive',
            });
            return;
        }

        setLoading(true);

        const result = await submitTestimonial({
            name: formData.name,
            rating: formData.rating,
            testimonial: formData.testimonial,
        });

        setLoading(false);

        if (result.success) {
            toast({
                title: '✅ Thank You!',
                description: 'Your testimonial has been submitted for review.',
            });
            setSubmitted(true);
            setFormData({ name: '', rating: 0, testimonial: '' });
        } else {
            toast({
                title: '❌ Submission Failed',
                description: result.error || 'Please try again later',
                variant: 'destructive',
            });
        }
    };

    const handleRatingClick = (rating: number) => {
        setFormData({ ...formData, rating });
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
                            Share Your Experience
                        </h1>
                        <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
                            We'd love to hear about your visit to Sai Salon. Your feedback helps us serve you better!
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-20 lg:py-28 bg-cream">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="max-w-2xl mx-auto">
                        {!submitted ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="service-card p-8 lg:p-12"
                            >
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    {/* Name Field */}
                                    <div>
                                        <label className="block text-sm font-medium mb-3">
                                            Your Name <span className="text-red-500">*</span>
                                        </label>
                                        <Input
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({ ...formData, name: e.target.value })
                                            }
                                            placeholder="e.g., Priya M."
                                            className="h-14 text-base"
                                            disabled={loading}
                                            required
                                        />
                                    </div>

                                    {/* Rating Field */}
                                    <div>
                                        <label className="block text-sm font-medium mb-3">
                                            Rate Your Experience <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex items-center gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <motion.button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => handleRatingClick(star)}
                                                    onMouseEnter={() => setHoveredRating(star)}
                                                    onMouseLeave={() => setHoveredRating(0)}
                                                    whileHover={{ scale: 1.2 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    className="focus:outline-none"
                                                    disabled={loading}
                                                >
                                                    <Star
                                                        className={`w-10 h-10 transition-all ${star <= (hoveredRating || formData.rating)
                                                                ? 'fill-gold text-gold'
                                                                : 'text-muted-foreground'
                                                            }`}
                                                    />
                                                </motion.button>
                                            ))}
                                            {formData.rating > 0 && (
                                                <span className="ml-3 text-sm text-muted-foreground">
                                                    {formData.rating} star{formData.rating !== 1 ? 's' : ''}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Testimonial Field */}
                                    <div>
                                        <label className="block text-sm font-medium mb-3">
                                            Your Testimonial <span className="text-red-500">*</span>
                                        </label>
                                        <Textarea
                                            value={formData.testimonial}
                                            onChange={(e) =>
                                                setFormData({ ...formData, testimonial: e.target.value })
                                            }
                                            placeholder="Tell us about your visit..."
                                            className="min-h-[150px] text-base resize-none"
                                            disabled={loading}
                                            required
                                        />
                                        <p className="text-xs text-muted-foreground mt-2">
                                            Your testimonial will be reviewed before being published on our website.
                                        </p>
                                    </div>

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        className="w-full h-14 btn-hero text-base"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="animate-spin mr-2">⏳</span>
                                                Submitting...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5 mr-2" />
                                                Submit Review
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                                className="service-card p-12 text-center"
                            >
                                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle className="w-10 h-10 text-accent" />
                                </div>
                                <h3 className="font-heading text-2xl font-bold mb-4">
                                    Thank You for Your Feedback!
                                </h3>
                                <p className="text-muted-foreground mb-8">
                                    Your testimonial has been submitted and will appear on our website once approved.
                                </p>
                                <Button
                                    onClick={() => setSubmitted(false)}
                                    className="btn-gold"
                                >
                                    Submit Another Review
                                </Button>
                            </motion.div>
                        )}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default SubmitTestimonial;
