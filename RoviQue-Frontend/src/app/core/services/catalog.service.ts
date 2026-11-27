import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiResponse } from '../models/auth.model';
import { CategoryDto, ProductDto } from '../models/commerce.model';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);

  getCategories(): Observable<CategoryDto[]> {
    return this.http
      .get<ApiResponse<CategoryDto[]>>('/api/v1/product/list/categories')
      .pipe(map((res) => res.data ?? []));
  }

  searchProducts(keyword = ''): Observable<ProductDto[]> {
    const params = new HttpParams().set('keyword', keyword.trim());
    return this.http
      .get<ApiResponse<ProductDto[]>>('/api/v1/product/list/search', { params })
      .pipe(map((res) => res.data ?? []));
  }

  addProductStub(): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>('/api/v1/product/add', {});
  }

  uploadBrandImages(brandId: number, files: File[]): Observable<string[]> {
    const formData = new FormData();
    formData.append('brandId', String(brandId));
    for (const file of files) {
      formData.append('file', file);
    }
    return this.http.post<string[]>('/api/v1/product/upload', formData);
  }
}
