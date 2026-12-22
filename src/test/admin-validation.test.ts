import {describe,it,expect} from 'vitest';
import {reviewSubmission,validateRecord} from '@/lib/admin/schemas';
import {assertReviewPhotoTotal} from '@/lib/admin/review-photos';
describe('Review and content safeguards',()=>{
 it('limits combined existing and new review photographs to three',()=>{expect(()=>assertReviewPhotoTotal(2,1)).not.toThrow();expect(()=>assertReviewPhotoTotal(2,2)).toThrow('up to 3');});
 it('public reviews reject caller-supplied approval and verified flags',()=>{expect(reviewSubmission.safeParse({reviewer_name:'Customer',rating:5,review_en:'Actual experience',product_name:'AAC Blocks',is_verified:true,moderation_status:'approved'}).success).toBe(false);});
 it('review ratings allow only integers from one to five',()=>{const base={reviewer_name:'Customer',review_en:'Actual experience',product_name:'AAC Blocks'};for(const rating of [0,6,2.5])expect(reviewSubmission.safeParse({...base,rating}).success).toBe(false);for(const rating of [1,5])expect(reviewSubmission.safeParse({...base,rating}).success).toBe(true);});
 it('new admin-managed reviews default to pending, unpublished and unverified',()=>{expect(validateRecord('reviews',{reviewer_name:'Customer',rating:4,review_en:'Actual experience'})).toMatchObject({moderation_status:'pending',is_verified:false,is_published:false});});
 it('enquiry status cannot be an unsupported value',()=>{expect(()=>validateRecord('enquiries',{message:'Quote request',status:'delivered'})).toThrow();});
 it('product size entries trim and discard blank lines without losing exact AAC dimensions',()=>{expect(validateRecord('products',{name_en:'AAC Blocks',slug:'aac-blocks',sizes:['24 x 8 x 4 inches',' ','24 x 8 x 6 inches','24 x 8 x 8 inches']})).toMatchObject({sizes:['24 x 8 x 4 inches','24 x 8 x 6 inches','24 x 8 x 8 inches']});});
});
