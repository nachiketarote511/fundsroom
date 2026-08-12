import { z } from 'zod';
const id = z.coerce.number().int().positive(); export const idSchema=z.object({id});
export const loginSchema=z.object({email:z.string().email(),password:z.string().min(1)});
export const customerSchema=z.object({name:z.string().min(2),mobile:z.string().regex(/^\+?[0-9]{10,15}$/,'Enter a valid mobile number'),email:z.string().email().optional().or(z.literal('')),business_name:z.string().optional(),gst_number:z.string().optional(),customer_type:z.enum(['RETAIL','WHOLESALE','DISTRIBUTOR']),address:z.string().optional(),status:z.enum(['LEAD','ACTIVE','INACTIVE']),follow_up_date:z.string().date().optional().or(z.literal('')),notes:z.string().optional()});
export const productSchema=z.object({name:z.string().min(2),sku:z.string().min(2).max(80),category:z.string().min(1),unit_price:z.coerce.number().positive(),current_stock:z.coerce.number().int().nonnegative(),minimum_stock:z.coerce.number().int().nonnegative(),warehouse_location:z.string().optional()});
export const followupSchema=z.object({note:z.string().min(1),follow_up_date:z.string().date().optional().or(z.literal('')).transform(value=>value||undefined)});
export const movementSchema=z.object({product_id:id,quantity:z.coerce.number().int().positive(),movement_type:z.enum(['IN','OUT']),reason:z.string().min(1)});
export const challanSchema=z.object({customer_id:id,items:z.array(z.object({product_id:id,quantity:z.coerce.number().int().positive()})).min(1)});
