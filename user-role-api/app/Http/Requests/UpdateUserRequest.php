<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateUserRequest extends FormRequest
{
    public function authorize(): bool {return true;}

    public function rules(): array
    {
        return [
            'full_name'=>"sometimes|string|max:50|unique:users,full_name,{$this->user->id}",
            'email'=>"sometimes|email|unique:users,email,{$this->user->id}",
            'password'=>'sometimes|string|min:16',
            'password_confirmation'=>'sometimes|same:password',
            'role_id'=>'nullable|exists:roles,id',
        ];
    }
}
