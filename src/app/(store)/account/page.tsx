import { AccountBio, AccountEmail, AccountOrders, AccountPassword, AccountProfile } from '@/screens/account';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui';
import { PackageIcon, ShieldCheckIcon } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className='container mx-auto px-2'>
      <div className='mx-auto flex w-full flex-col gap-6'>
        <div className='grid items-start gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]'>
          <Card className='h-fit'>
            <CardContent>
              <AccountProfile />
            </CardContent>
          </Card>

          <div className='flex flex-col gap-6'>
            <Card>
              <CardHeader className='border-b'>
                <CardTitle className='flex items-center gap-2'>
                  <PackageIcon className='size-4 text-primary' />
                  Мои заказы
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AccountOrders />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='border-b'>
                <CardTitle>Личные данные</CardTitle>
              </CardHeader>
              <CardContent>
                <AccountBio />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='border-b'>
                <CardTitle className='flex items-center gap-2'>
                  <ShieldCheckIcon className='size-4 text-primary' />
                  Безопасность
                </CardTitle>
              </CardHeader>
              <CardContent className='flex flex-col gap-4'>
                <AccountEmail />
                <AccountPassword />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
