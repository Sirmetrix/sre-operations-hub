export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_activity: {
        Row: {
          actor_id: string | null
          created_at: string
          id: string
          operation: string
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          id?: string
          operation: string
          record_id?: string | null
          table_name: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          id?: string
          operation?: string
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          category_type: string
          created_at: string
          description_en: string | null
          description_hi: string | null
          id: string
          image_url: string | null
          is_active: boolean
          name_en: string
          name_hi: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_type?: string
          created_at?: string
          description_en?: string | null
          description_hi?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name_en: string
          name_hi?: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category_type?: string
          created_at?: string
          description_en?: string | null
          description_hi?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name_en?: string
          name_hi?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          created_at: string
          customer_name: string | null
          id: string
          message: string
          page_url: string | null
          phone: string | null
          product_name: string | null
          selected_size: string | null
          selected_variant: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name?: string | null
          id?: string
          message: string
          page_url?: string | null
          phone?: string | null
          product_name?: string | null
          selected_size?: string | null
          selected_variant?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string | null
          id?: string
          message?: string
          page_url?: string | null
          phone?: string | null
          product_name?: string | null
          selected_size?: string | null
          selected_variant?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer_en: string
          answer_hi: string | null
          created_at: string
          id: string
          is_published: boolean
          question_en: string
          question_hi: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_en: string
          answer_hi?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          question_en: string
          question_hi?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer_en?: string
          answer_hi?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          question_en?: string
          question_hi?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      gallery: {
        Row: {
          alt_en: string | null
          alt_hi: string | null
          created_at: string
          gallery_type: string | null
          id: string
          image_url: string
          is_published: boolean
          sort_order: number
          title_en: string | null
          title_hi: string | null
        }
        ComputedFields: never
        Insert: {
          alt_en?: string | null
          alt_hi?: string | null
          created_at?: string
          gallery_type?: string | null
          id?: string
          image_url: string
          is_published?: boolean
          sort_order?: number
          title_en?: string | null
          title_hi?: string | null
        }
        Update: {
          alt_en?: string | null
          alt_hi?: string | null
          created_at?: string
          gallery_type?: string | null
          id?: string
          image_url?: string
          is_published?: boolean
          sort_order?: number
          title_en?: string | null
          title_hi?: string | null
        }
        Relationships: []
      }
      media_library: {
        Row: {
          created_at: string
          folder: string
          id: string
          mime_type: string
          name: string
          size_bytes: number
          storage_path: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          folder: string
          id?: string
          mime_type: string
          name: string
          size_bytes: number
          storage_path: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          folder?: string
          id?: string
          mime_type?: string
          name?: string
          size_bytes?: number
          storage_path?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          category_id: string | null
          created_at: string
          description_en: string | null
          description_hi: string | null
          gallery_urls: string[]
          id: string
          image_url: string | null
          is_featured: boolean
          is_published: boolean
          name_en: string
          name_hi: string
          sizes: string[]
          slug: string
          sort_order: number
          specifications: NonNullable<Json>
          updated_at: string
          variants: string[]
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          description_en?: string | null
          description_hi?: string | null
          gallery_urls?: string[]
          id?: string
          image_url?: string | null
          is_featured?: boolean
          is_published?: boolean
          name_en: string
          name_hi?: string
          sizes?: string[]
          slug: string
          sort_order?: number
          specifications?: NonNullable<Json>
          updated_at?: string
          variants?: string[]
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description_en?: string | null
          description_hi?: string | null
          gallery_urls?: string[]
          id?: string
          image_url?: string | null
          is_featured?: boolean
          is_published?: boolean
          name_en?: string
          name_hi?: string
          sizes?: string[]
          slug?: string
          sort_order?: number
          specifications?: NonNullable<Json>
          updated_at?: string
          variants?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          category_id: string | null
          client_name: string | null
          completion_date: string | null
          cover_image: string | null
          created_at: string
          description_en: string | null
          description_hi: string | null
          gallery_urls: string[]
          id: string
          is_featured: boolean
          is_published: boolean
          is_verified: boolean
          location: string | null
          project_status: string
          slug: string
          sort_order: number
          title_en: string
          title_hi: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          client_name?: string | null
          completion_date?: string | null
          cover_image?: string | null
          created_at?: string
          description_en?: string | null
          description_hi?: string | null
          gallery_urls?: string[]
          id?: string
          is_featured?: boolean
          is_published?: boolean
          is_verified?: boolean
          location?: string | null
          project_status?: string
          slug: string
          sort_order?: number
          title_en: string
          title_hi?: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          client_name?: string | null
          completion_date?: string | null
          cover_image?: string | null
          created_at?: string
          description_en?: string | null
          description_hi?: string | null
          gallery_urls?: string[]
          id?: string
          is_featured?: boolean
          is_published?: boolean
          is_verified?: boolean
          location?: string | null
          project_status?: string
          slug?: string
          sort_order?: number
          title_en?: string
          title_hi?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          created_at: string
          id: string
          is_published: boolean
          is_verified: boolean
          moderation_status: string
          photo_paths: string[]
          product_name: string | null
          purchase_details: string | null
          rating: number
          review_date: string | null
          review_en: string
          review_hi: string | null
          reviewer_name: string
          sort_order: number
          source: string | null
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_published?: boolean
          is_verified?: boolean
          moderation_status?: string
          photo_paths?: string[]
          product_name?: string | null
          purchase_details?: string | null
          rating: number
          review_date?: string | null
          review_en: string
          review_hi?: string | null
          reviewer_name: string
          sort_order?: number
          source?: string | null
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_published?: boolean
          is_verified?: boolean
          moderation_status?: string
          photo_paths?: string[]
          product_name?: string | null
          purchase_details?: string | null
          rating?: number
          review_date?: string | null
          review_en?: string
          review_hi?: string | null
          reviewer_name?: string
          sort_order?: number
          source?: string | null
          source_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          content_key: string
          id: string
          is_published: boolean
          updated_at: string
          value_en: string | null
          value_hi: string | null
        }
        ComputedFields: never
        Insert: {
          content_key: string
          id?: string
          is_published?: boolean
          updated_at?: string
          value_en?: string | null
          value_hi?: string | null
        }
        Update: {
          content_key?: string
          id?: string
          is_published?: boolean
          updated_at?: string
          value_en?: string | null
          value_hi?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
