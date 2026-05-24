"""Custom pagination for JLK Grocery API."""

from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response


class CustomPagination(PageNumberPagination):
    """Custom pagination class with configurable page size."""
    
    page_size = 20
    page_size_query_param = 'page_size'
    page_size_query_description = 'Number of results to return per page'
    max_page_size = 100
    
    def get_paginated_response(self, data):
        return Response({
            'count': self.page.paginator.count,
            'next': self.get_next_link(),
            'previous': self.get_previous_link(),
            'page_size': self.page_size,
            'total_pages': self.page.paginator.num_pages,
            'current_page': self.page.number,
            'results': data
        })


class SmallPagination(PageNumberPagination):
    """Pagination with smaller default page size."""
    
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 50


class LargePagination(PageNumberPagination):
    """Pagination with larger default page size."""
    
    page_size = 50
    page_size_query_param = 'page_size'
    max_page_size = 200
