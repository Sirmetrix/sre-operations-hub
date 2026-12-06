import { createFileRoute,Outlet } from '@tanstack/react-router';
import { useEffect,useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { AdminWorkspace } from '@/components/site/AdminWorkspace';
export const Route=createFileRoute('/admin')({ssr:false,head:()=>({meta:[{title:'Administration | SHRII RAM ENTERPRISESZ'},{name:'description',content:'Secure SRE website administration.'},{property:'og:title',content:'SRE Administration'},{property:'og:description',content:'Authorized website management.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),component:AdminPage});
function AdminPage(){const [email,setEmail]=useState<string|null>(null);const [checking,setChecking]=useState(true);const [error,setError]=useState('');const [busy,setBusy]=useState(false);const qc=useQueryClient();
 const verify=async()=>{const {data}=await supabase.auth.getUser();if(data.user){const role=await supabase.rpc('is_admin');if(!role.error&&role.data){setEmail(data.user.email??'Administrator');setChecking(false);return;}}setEmail(null);setChecking(false);};
 useEffect(()=>{void verify();},[]);
 const logout=async()=>{await qc.cancelQueries();qc.clear();await supabase.auth.signOut();setEmail(null);};
 if(checking)return <div className="grid min-h-screen place-items-center">Checking access…</div>;
 if(email)return <><AdminWorkspace email={email} onLogout={logout}/><Outlet/></>;
 return <div className="grid min-h-screen place-items-center bg-background p-5"><div className="w-full max-w-md"><p className="eyebrow text-primary">SHRII RAM ENTERPRISESZ</p><h1 className="mt-4 text-3xl font-bold">Admin login</h1><form className="mt-8 space-y-5 border border-border bg-card p-7" onSubmit={async e=>{e.preventDefault();const fd=new FormData(e.currentTarget);setBusy(true);setError('');const {error}=await supabase.auth.signInWithPassword({email:String(fd.get('email')).trim(),password:String(fd.get('password'))});if(error)setError(error.message);else{const role=await supabase.rpc('is_admin');if(role.error||!role.data){await supabase.auth.signOut();setError('This account is not an authorized administrator.');}else await verify();}setBusy(false);}}><label className="grid gap-2">Email address<input name="email" type="email" autoComplete="username" required className="border border-input bg-background p-3"/></label><label className="grid gap-2">Password<input name="password" type="password" autoComplete="current-password" required className="border border-input bg-background p-3"/></label>{error&&<p role="alert" className="text-destructive">{error}</p>}<Button type="submit" disabled={busy} className="w-full">{busy?'Verifying…':'Sign in securely'}</Button></form></div></div>;
}
