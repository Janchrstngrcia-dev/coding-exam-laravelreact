<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreUserRequest extends FormRequest
{
    public function authorize(): bool {return true;}
    public function rules(): array
    {
        return [
            'full_name'=>'required|string|max:50|unique:users,full_name',
            'email'=>'required|email|unique:users,email',
            'password'=>'required|string|min:16',
            'password_confirmation'=>'required|same:password',
            'role_id'=>'nullable|exists:roles,id',
        ];
    }
}
