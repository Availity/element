import{j as o}from"./iframe-CgWeiHbC.js";import{C as p}from"./RadioGroup-BARgUiTz.js";import{B as m}from"./index-DdrKUElO.js";import{P as l}from"./index-CL4KbuhF.js";import{T as n}from"./index-1fHdsz6T.js";import{c as e,d as i}from"./index-CnYlYpan.js";import{G as d}from"./index-D8p15u05.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-revdofUy.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-CU7F1MK2.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DTNbrzfK.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-BmJOXm9M.js";import"./styled-DmfqcmCP.js";import"./IconButton-_fxSwIqW.js";import"./memoTheme-BtMtmLbU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-wisSss3G.js";import"./useTimeout-BFEmfHkj.js";import"./TransitionGroupContext-rbrUiv46.js";import"./useForkRef-Dvphpy-p.js";import"./useEventCallback-C0nkACXQ.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BmnuVq1G.js";import"./Tooltip-CbJ6Du2u.js";import"./useTheme-X5UaMtsQ.js";import"./useSlot-CfnrwJ4U.js";import"./mergeSlotProps-BhCmTjH5.js";import"./useControlled-CZMR7u1a.js";import"./getReactElementRef-D5o7pnjc.js";import"./Portal-BjozSVMb.js";import"./utils-Cv1TDHU1.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-6fSc2y7s.js";import"./Button-D0Ms8rr7.js";import"./Paper-C8rTIiY9.js";import"./Typography-zQJFoIRd.js";import"./index-MVgG_W0q.js";import"./index-CiFcexdB.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-ZWAP-fM8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C4n7HVZE.js";import"./formControlState-Dq1zat_P.js";import"./Select-kwXXw_ub.js";import"./SelectFocusSourceContext-B0ZvNLoq.js";import"./Popover-fubFAev1.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-B6haWt8A.js";import"./debounce-Be36O1Ab.js";import"./Modal-8YCnMRD_.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-zi02Jfa7.js";import"./Fade-CG3VH1Dz.js";import"./List-CaX3lKM0.js";import"./createSvgIcon-DmsrPrJX.js";import"./OutlinedInput-Bcai2vME.js";import"./FormHelperText-pNG7de0r.js";import"./FormControlLabel-CZPWlXse.js";import"./Switch-DnEzYeXx.js";import"./SwitchBase-DhZkWLPq.js";import"./Radio-DT-bNFge.js";import"./RadioGroup-DD5Rw4Xr.js";import"./FormGroup-BZaDMcfC.js";import"./Stack-CrVJ2ImG.js";import"./styled-CHpFePm4.js";import"./Box-HFFTLo3V.js";import"./Divider-BChgMu3Y.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-Dmi2dGso.js";import"./Container-CTmYZ_kq.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
