const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzYVTL5-4FCUZuD0vmR9a3f-htJCwSZct_lyHx3F08qhvyr26kjprTluFVf17bTysg/exec';

export interface Testimonial {
    name: string;
    rating: number;
    text: string;
}

export interface TestimonialSubmission {
    name: string;
    rating: number;
    testimonial: string;
}

/**
 * Fetch approved testimonials from Google Sheets
 */
export const fetchApprovedTestimonials = async (): Promise<Testimonial[]> => {
    try {
        const formData = new FormData();
        formData.append('action', 'getApprovedTestimonials');

        const response = await fetch(WEB_APP_URL, {
            method: 'POST',
            body: formData,
        });

        const result = await response.text();
        const data = JSON.parse(result);

        if (data.success && data.testimonials) {
            return data.testimonials;
        } else {
            console.error('Failed to fetch testimonials:', data.error);
            return [];
        }
    } catch (error) {
        console.error('Error fetching testimonials:', error);
        return [];
    }
};

/**
 * Submit a new testimonial to Google Sheets
 */
export const submitTestimonial = async (
    submission: TestimonialSubmission
): Promise<{ success: boolean; message?: string; error?: string }> => {
    try {
        const formData = new FormData();
        formData.append('action', 'submitTestimonial');
        formData.append('name', submission.name);
        formData.append('rating', submission.rating.toString());
        formData.append('testimonial', submission.testimonial);

        const response = await fetch(WEB_APP_URL, {
            method: 'POST',
            body: formData,
        });

        const result = await response.text();
        const data = JSON.parse(result);

        return data;
    } catch (error: any) {
        console.error('Error submitting testimonial:', error);
        return {
            success: false,
            error: error.message || 'Failed to submit testimonial',
        };
    }
};
