'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Profile } from '@/types/profile'
import { updateProfile } from '../../../actions/profile'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

interface ProfileFormProps {
    initialProfile: Profile
  }

export default function ProfileForm({ initialProfile }: ProfileFormProps) {
    const [profile, setProfile] = useState<Profile>(initialProfile)
    const [isEditing, setIsEditing] = useState(false)
    const router = useRouter()
  
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target
      setProfile((prev) => ({ ...prev, [name]: value }))
    }
  
    const handleGenderChange = (value: string) => {
      setProfile((prev) => ({ ...prev, gender: value as 'male' | 'female' | 'other' }))
    }
  
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      await updateProfile(profile)
      setIsEditing(false)
      router.refresh()
    }

    return (
        <div>
        
        <div className="mx-auto max-w-lg text-center">
            <h1 className="text-2xl font-bold sm:text-3xl">Edit Your Profile</h1>

            <p className="mt-4 text-gray-500">
            Feel Free to adjust your information, Friends &lt;3
            </p>
        </div>

        <div className="flex justify-center items-center pt-4 pb-6 relative group ">
            <img 
                src="../profile-picture.jpeg" 
                alt="Profile Picture" 
                className="w-36 h-36 rounded-full border-2 text-center border-gray-300 object-cover"
            />
            <div className="absolute flex justify-center items-center w-36 h-36 rounded-full bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg">Change Picture</span>
            </div>
        </div>

        <div className="flow-root rounded-lg border border-gray-300 py-3 shadow-sm mx-48 mb-16">
            <form className="text-sm" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="flex items-center p-3 even:bg-gray-50">
                    <Label htmlFor="fullName" className="font-medium text-gray-900">
                        Full Name
                    </Label>
                    </div>
                    <div className="p-3 even:bg-gray-50 sm:col-span-2">
                    <Input
                        id="fullName"
                        name="fullName"
                        value={profile.fullName}
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className="w-full text-gray-700"
                    />
                    </div>

                    <div className="flex items-center p-3 even:bg-gray-50">
                    <Label htmlFor="username" className="font-medium text-gray-900">
                        Username
                    </Label>
                    </div>
                    <div className="p-3 even:bg-gray-50 sm:col-span-2">
                    <Input
                        id="username"
                        name="username"
                        value={profile.username}
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className="w-full text-gray-700"
                    />
                    </div>

                    <div className="flex items-center p-3 even:bg-gray-50">
                    <Label htmlFor="email" className="font-medium text-gray-900">
                        Email
                    </Label>
                    </div>
                    <div className="p-3 even:bg-gray-50 sm:col-span-2">
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        value={profile.email}
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className="w-full text-gray-700"
                    />
                    </div>

                    <div className="flex items-center p-3 even:bg-gray-50">
                    <Label className="font-medium text-gray-900">Gender</Label>
                    </div>
                    <div className="p-3 even:bg-gray-50 sm:col-span-2">
                    <RadioGroup
                        value={profile.gender}
                        onValueChange={handleGenderChange}
                        disabled={!isEditing}
                        className="flex space-x-4"
                    >
                        <div className="flex items-center space-x-2">
                        <RadioGroupItem value="male" id="male" />
                        <Label htmlFor="male">Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                        <RadioGroupItem value="female" id="female" />
                        <Label htmlFor="female">Female</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other">Other</Label>
                        </div>
                    </RadioGroup>
                    </div>

                    <div className="flex items-center p-3 even:bg-gray-50">
                    <Label className="font-medium text-gray-900">ASL Learning Skill</Label>
                    </div>
                    <div className="p-3 even:bg-gray-50 sm:col-span-2">
                    <select
                        id="aslLearningSkill"
                        name="aslLearningSkill"
                        className="w-full text-gray-700"
                    >
                        <option value="Level 0 (beginner)">Level 0 (newbie)</option>
                        <option value="Level 1 (beginner)">Level 1 (beginner)</option>
                        <option value="Level 2 (beginner-intermediate)">Level 2 (intermediate)</option>
                        <option value="Level 3 (intermediate)">Level 3 (advanced)</option>
                        <option value="Level 4 (advanced)">Level 4 (expert)</option>
                        <option value="Level 5 (Master of ASL)">Level 5 (Master of ASL)</option>
                    </select>
                    </div>

                    <div className="flex items-center p-3 even:bg-gray-50">
                    <Label htmlFor="bio" className="font-medium text-gray-900">
                        Bio
                    </Label>
                    </div>
                    <div className="p-3 even:bg-gray-50 sm:col-span-2">
                    <Textarea
                        id="bio"
                        name="bio"
                        value={profile.bio}
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className="w-full text-gray-700"
                    />
                    </div>
                </div>
                
                <div  className="space-x-2 flex justify-center w-full">
                    {isEditing ? (
                        <div>
                        <Button type="submit" className='mr-2'>Save</Button>
                        <Button
                        type="button"
                        variant="outline"
                        onClick={() => window.location.reload()} // Refresh page
                        >
                        Cancel
                        </Button>

                        </div>
                    ) : (
                        <Button type="button" onClick={() => setIsEditing(true)}>
                        Edit
                        </Button>
                    )}
                </div>
            </form>
        </div>
    </div>
  )
}