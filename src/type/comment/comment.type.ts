export interface CreateCommentDTO {
    blog_id: number;
    parent_id?: number | null;
    user_id: number;
    comment: string;
}

export interface UpdateCommentDTO {
    comment: string;
}

export interface CommentResponseDTO {
    id: number;
    blog_id: number;
    user_id: number;
    parent_id: number | null;
    comment: string;
    is_edited: boolean | null;
    status: 'active' | 'hidden' | 'deleted';
    created_at: Date |null;
    updated_at: Date |null;
}

export interface CommentPaginationDTO {
    page: number;
    limit: number;
}


export interface PaginatedCommentResponseDTO {
    data: CommentResponseDTO[];
    pagination: {
        currentPage: number;
        limit: number;
        totalComments: number;
        totalPages: number;
        hasNextPage: boolean;
    };
}
